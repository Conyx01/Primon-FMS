const PMI_CONSIGNEE_RE = /phil+ip\s*morris|pmi/i;

export type PmiDetectableSi =
  | {
      certificateTemplate?: string | null;
      consignee?: string | null;
      consigneeAddress?: string | null;
    }
  | null
  | undefined;

/**
 * Returns true when Shipping Instructions designate a Philip Morris International
 * (PME Method #751) certificate — either via explicit template selection or
 * by matching Philip Morris / Phillip Morris / PMI in consignee details.
 */
export function isPmiShippingInstructions(si: PmiDetectableSi): boolean {
  if (!si) return false;
  return Boolean(
    si.certificateTemplate === "pmi" ||
      PMI_CONSIGNEE_RE.test(si.consignee || "") ||
      PMI_CONSIGNEE_RE.test(si.consigneeAddress || "")
  );
}
