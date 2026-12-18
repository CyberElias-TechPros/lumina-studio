export interface CampaignFunnelInput {
  reach: number;
  clicks: number;
  leads: number;
  conversions: number;
  spendNgn: number;
  revenueNgn: number;
}

export interface CampaignFunnelResult {
  clickThroughRatePercent: number | null;
  leadRatePercent: number | null;
  leadToConversionPercent: number | null;
  costPerLeadNgn: number | null;
  costPerConversionNgn: number | null;
  returnOnAdSpend: number | null;
  warnings: string[];
}

function finiteNonNegative(value: number): number {
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function ratioPercent(numerator: number, denominator: number): number | null {
  return denominator > 0 ? (numerator / denominator) * 100 : null;
}

export function calculateCampaignFunnel(input: CampaignFunnelInput): CampaignFunnelResult {
  const reach = finiteNonNegative(input.reach);
  const clicks = finiteNonNegative(input.clicks);
  const leads = finiteNonNegative(input.leads);
  const conversions = finiteNonNegative(input.conversions);
  const spendNgn = finiteNonNegative(input.spendNgn);
  const revenueNgn = finiteNonNegative(input.revenueNgn);
  const warnings: string[] = [];

  if (clicks > reach)
    warnings.push(
      "Clicks exceed reach. Confirm that both values use the same reporting window and definition.",
    );
  if (leads > clicks)
    warnings.push(
      "Leads exceed clicks. Check whether leads came from other channels or the click count is incomplete.",
    );
  if (conversions > leads)
    warnings.push(
      "Conversions exceed leads. Check attribution rules and the funnel stage definitions.",
    );
  if (spendNgn > 0 && revenueNgn === 0)
    warnings.push(
      "Revenue is zero, so return on ad spend is shown as 0×; this does not prove the campaign caused the revenue result.",
    );

  return {
    clickThroughRatePercent: ratioPercent(clicks, reach),
    leadRatePercent: ratioPercent(leads, clicks),
    leadToConversionPercent: ratioPercent(conversions, leads),
    costPerLeadNgn: leads > 0 ? spendNgn / leads : null,
    costPerConversionNgn: conversions > 0 ? spendNgn / conversions : null,
    returnOnAdSpend: spendNgn > 0 ? revenueNgn / spendNgn : null,
    warnings,
  };
}

export interface EngagementInput {
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  denominator: number;
}

export function calculateEngagementRate(input: EngagementInput) {
  const engagements = [input.likes, input.comments, input.shares, input.saves].reduce(
    (sum, value) => sum + finiteNonNegative(value),
    0,
  );
  const denominator = finiteNonNegative(input.denominator);
  return {
    engagements,
    denominator,
    ratePercent: ratioPercent(engagements, denominator),
  };
}

export function parseShutterSpeed(value: string): number | null {
  const clean = value.trim();
  const fraction = clean.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    if (numerator > 0 && denominator > 0) return numerator / denominator;
    return null;
  }
  const seconds = Number(clean);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : null;
}

export function calculateExposureValue(input: {
  aperture: number;
  shutterSeconds: number;
  iso: number;
}) {
  const { aperture, shutterSeconds, iso } = input;
  if (
    !Number.isFinite(aperture) ||
    aperture <= 0 ||
    !Number.isFinite(shutterSeconds) ||
    shutterSeconds <= 0 ||
    !Number.isFinite(iso) ||
    iso <= 0
  ) {
    return null;
  }
  const ev100 = Math.log2((aperture * aperture) / shutterSeconds) - Math.log2(iso / 100);
  return Number.isFinite(ev100) ? ev100 : null;
}

export interface VideoExportEstimateInput {
  durationMinutes: number;
  videoBitrateMbps: number;
  audioBitrateKbps: number;
  overheadPercent: number;
}

export function estimateVideoExportSize(input: VideoExportEstimateInput) {
  const values = [
    input.durationMinutes,
    input.videoBitrateMbps,
    input.audioBitrateKbps,
    input.overheadPercent,
  ];
  if (values.some((value) => !Number.isFinite(value) || value < 0) || input.durationMinutes <= 0) {
    return null;
  }
  const durationSeconds = input.durationMinutes * 60;
  // Decimal MB: (video Mbps + audio Mbps) × seconds ÷ 8.
  const baseMegabytes =
    ((input.videoBitrateMbps + input.audioBitrateKbps / 1000) * durationSeconds) / 8;
  const megabytes = baseMegabytes * (1 + input.overheadPercent / 100);
  return {
    megabytes,
    gigabytes: megabytes / 1000,
    baseMegabytes,
  };
}

function ipv4ToNumber(address: string): number | null {
  const parts = address.trim().split(".");
  if (parts.length !== 4) return null;
  const octets: number[] = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith("0")) return null;
    const value = Number(part);
    if (value < 0 || value > 255) return null;
    octets.push(value);
  }
  return (((octets[0] << 24) >>> 0) + (octets[1] << 16) + (octets[2] << 8) + octets[3]) >>> 0;
}

function numberToIpv4(value: number): string {
  const n = value >>> 0;
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

export interface Ipv4SubnetResult {
  address: string;
  prefix: number;
  subnetMask: string;
  networkAddress: string;
  broadcastAddress: string;
  totalAddresses: number;
  usableHosts: number;
  firstUsable: string;
  lastUsable: string;
  note: string;
}

export function calculateIpv4Subnet(address: string, prefixInput: number): Ipv4SubnetResult | null {
  const host = ipv4ToNumber(address);
  if (!Number.isInteger(prefixInput) || prefixInput < 0 || prefixInput > 32 || host === null) {
    return null;
  }
  const prefix = prefixInput;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcard = ~mask >>> 0;
  const network = (host & mask) >>> 0;
  const broadcast = (network | wildcard) >>> 0;
  const totalAddresses = 2 ** (32 - prefix);
  let usableHosts: number;
  let firstUsable: number;
  let lastUsable: number;
  let note =
    "For ordinary IPv4 subnets, the network and broadcast addresses are not assigned to hosts.";

  if (prefix <= 30) {
    usableHosts = Math.max(0, totalAddresses - 2);
    firstUsable = network + 1;
    lastUsable = broadcast - 1;
  } else if (prefix === 31) {
    // RFC 3021 point-to-point links use both addresses as endpoints.
    usableHosts = 2;
    firstUsable = network;
    lastUsable = broadcast;
    note =
      "A /31 is commonly used for point-to-point links; both addresses can be endpoints (RFC 3021). Follow the network's addressing policy.";
  } else {
    usableHosts = 1;
    firstUsable = network;
    lastUsable = network;
    note =
      "A /32 identifies one address; it is not a multi-host subnet. Follow the network's routing policy.";
  }

  return {
    address: numberToIpv4(host),
    prefix,
    subnetMask: numberToIpv4(mask),
    networkAddress: numberToIpv4(network),
    broadcastAddress: numberToIpv4(broadcast),
    totalAddresses,
    usableHosts,
    firstUsable: numberToIpv4(firstUsable),
    lastUsable: numberToIpv4(lastUsable),
    note,
  };
}

export type SupportPriority = "P1" | "P2" | "P3" | "P4";

/** A teaching matrix only; local support policy always takes precedence. */
export function calculateSupportPriority(impact: number, urgency: number): SupportPriority | null {
  if (
    !Number.isInteger(impact) ||
    !Number.isInteger(urgency) ||
    impact < 1 ||
    impact > 3 ||
    urgency < 1 ||
    urgency > 3
  ) {
    return null;
  }
  const matrix: Record<number, Record<number, SupportPriority>> = {
    3: { 3: "P1", 2: "P2", 1: "P3" },
    2: { 3: "P2", 2: "P3", 1: "P3" },
    1: { 3: "P3", 2: "P4", 1: "P4" },
  };
  return matrix[impact][urgency];
}

export const TEACHING_SEQUENCE = [
  { id: "retrieval", label: "Welcome and retrieval", weight: 10 },
  { id: "explain", label: "Explain the key idea", weight: 15 },
  { id: "demonstrate", label: "Instructor demonstration", weight: 20 },
  { id: "guided", label: "Guided practice", weight: 30 },
  { id: "independent", label: "Independent attempt", weight: 15 },
  { id: "feedback", label: "Feedback, exit check and next step", weight: 10 },
] as const;

export function buildTeachingRunSheet(totalMinutes: number) {
  if (!Number.isInteger(totalMinutes) || totalMinutes < 15 || totalMinutes > 360) return null;
  const exact = TEACHING_SEQUENCE.map((stage) => (totalMinutes * stage.weight) / 100);
  const minutes = exact.map(Math.floor);
  let remaining = totalMinutes - minutes.reduce((sum, value) => sum + value, 0);
  const byRemainder = exact
    .map((value, index) => ({ index, remainder: value - Math.floor(value) }))
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let index = 0; index < remaining; index += 1)
    minutes[byRemainder[index % byRemainder.length].index] += 1;
  remaining = totalMinutes - minutes.reduce((sum, value) => sum + value, 0);
  if (remaining !== 0) return null;
  return TEACHING_SEQUENCE.map((stage, index) => ({ ...stage, minutes: minutes[index] }));
}
