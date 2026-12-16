import { createHmac, randomBytes, randomInt, timingSafeEqual } from "crypto";

export interface CaptchaChallengePublic {
  kind: "math" | "word";
  displayText: string;
  instruction: string;
  placeholder: string;
  token: string;
}

interface CaptchaPayload {
  id: string;
  hash: string;
  exp: number;
}

const WORD_BANK = [
  "CLOUD",
  "SWIFT",
  "STACK",
  "LOGIC",
  "SCALE",
  "TRUST",
  "PULSE",
  "CRAFT",
  "CODES",
  "NEXUS",
  "BUILD",
  "SMART",
  "GUARD",
  "PRISM",
  "SPARK",
  "CORE7",
  "SYNC9",
  "DEV24",
];

const globalForCaptcha = globalThis as unknown as {
  __uddoktaCaptchaSecret?: string;
  __uddoktaUsedChallenges?: Map<string, number>;
};

function getCaptchaSecret(): string {
  const configured = process.env.CONTACT_CAPTCHA_SECRET?.trim();
  if (configured) return configured;

  if (!globalForCaptcha.__uddoktaCaptchaSecret) {
    globalForCaptcha.__uddoktaCaptchaSecret = randomBytes(32).toString("hex");
  }
  return globalForCaptcha.__uddoktaCaptchaSecret;
}

function getUsedStore(): Map<string, number> {
  if (!globalForCaptcha.__uddoktaUsedChallenges) {
    globalForCaptcha.__uddoktaUsedChallenges = new Map();
  }
  return globalForCaptcha.__uddoktaUsedChallenges;
}

function cleanupUsedStore(store: Map<string, number>, now: number) {
  for (const [id, exp] of store.entries()) {
    if (exp <= now) {
      store.delete(id);
    }
  }
}

function hashAnswer(id: string, normalizedAnswer: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`${id}:${normalizedAnswer}`)
    .digest("base64url");
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

function buildMathChallenge(): {
  displayText: string;
  answer: string;
  instruction: string;
  placeholder: string;
} {
  const opIndex = randomInt(0, 3);
  if (opIndex === 0) {
    const a = randomInt(2, 19);
    const b = randomInt(1, 15);
    return {
      displayText: `${a} + ${b} = ?`,
      answer: String(a + b),
      instruction: "Solve the quick math check below",
      placeholder: "Enter sum (e.g. 8)",
    };
  }
  if (opIndex === 1) {
    const b = randomInt(2, 12);
    const a = b + randomInt(2, 16);
    return {
      displayText: `${a} - ${b} = ?`,
      answer: String(a - b),
      instruction: "Solve the quick math check below",
      placeholder: "Enter result",
    };
  }
  const a = randomInt(2, 9);
  const b = randomInt(2, 9);
  return {
    displayText: `${a} × ${b} = ?`,
    answer: String(a * b),
    instruction: "Multiply the two numbers below",
    placeholder: "Enter product",
  };
}

function buildWordChallenge(): {
  displayText: string;
  answer: string;
  instruction: string;
  placeholder: string;
} {
  const word = WORD_BANK[randomInt(0, WORD_BANK.length)];
  return {
    displayText: word,
    answer: word.toLowerCase(),
    instruction: "Type the verification word shown",
    placeholder: "Type the exact word",
  };
}

export function createCaptchaChallenge(): CaptchaChallengePublic {
  const secret = getCaptchaSecret();
  const id = randomBytes(12).toString("base64url");
  const isMath = randomInt(0, 2) === 0;
  const generated = isMath ? buildMathChallenge() : buildWordChallenge();

  const payload: CaptchaPayload = {
    id,
    hash: hashAnswer(id, generated.answer.trim().toLowerCase(), secret),
    exp: Date.now() + 15 * 60 * 1000,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(payloadB64, secret);

  return {
    kind: isMath ? "math" : "word",
    displayText: generated.displayText,
    instruction: generated.instruction,
    placeholder: generated.placeholder,
    token: `${payloadB64}.${sig}`,
  };
}

export function verifyCaptchaChallenge(
  token: string,
  userAnswer: string
): { valid: true } | { valid: false; reason: string } {
  const normalizedToken = token.trim();
  const normalizedAnswer = userAnswer.trim().toLowerCase();

  if (!normalizedToken || !normalizedAnswer) {
    return { valid: false, reason: "Please complete the security verification challenge." };
  }

  const parts = normalizedToken.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "Invalid security token. Please solve the refreshed challenge." };
  }

  const [payloadB64, sig] = parts;
  const secret = getCaptchaSecret();
  const expectedSig = signPayload(payloadB64, secret);

  const sigBuf = Buffer.from(sig);
  const expectedSigBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedSigBuf.length || !timingSafeEqual(sigBuf, expectedSigBuf)) {
    return { valid: false, reason: "Security verification expired or invalid. Please try the new challenge." };
  }

  let payload: CaptchaPayload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as CaptchaPayload;
  } catch {
    return { valid: false, reason: "Malformed security token. Please refresh the challenge." };
  }

  const now = Date.now();
  if (!payload?.id || !payload?.hash || typeof payload.exp !== "number" || payload.exp <= now) {
    return { valid: false, reason: "Security challenge expired. Please solve the new challenge." };
  }

  const usedStore = getUsedStore();
  cleanupUsedStore(usedStore, now);
  if (usedStore.has(payload.id)) {
    return { valid: false, reason: "This security challenge was already used. Please solve the new one." };
  }

  const candidateHash = hashAnswer(payload.id, normalizedAnswer, secret);
  const hashBuf = Buffer.from(candidateHash);
  const expectedHashBuf = Buffer.from(payload.hash);
  if (hashBuf.length !== expectedHashBuf.length || !timingSafeEqual(hashBuf, expectedHashBuf)) {
    return { valid: false, reason: "Incorrect security verification answer. Please try the refreshed challenge." };
  }

  usedStore.set(payload.id, payload.exp);
  return { valid: true };
}
