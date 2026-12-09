import { describe, expect, it } from "vitest";
import { buildEnquiryMailto, emptyEnquiry, validateEnquiry } from "@/lib/enquiry";

const valid = {
  ...emptyEnquiry,
  name: "Asha Patel",
  email: "asha@example.com",
  message: "Need a quote for a batch steam sterilizer.",
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("requires name, email and message", () => {
    const errors = validateEnquiry(emptyEnquiry);
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects malformed emails", () => {
    expect(validateEnquiry({ ...valid, email: "asha@" }).email).toBeDefined();
    expect(validateEnquiry({ ...valid, email: "asha example.com" }).email).toBeDefined();
  });

  it("treats phone as optional but validates when present", () => {
    expect(validateEnquiry({ ...valid, phone: "" }).phone).toBeUndefined();
    expect(validateEnquiry({ ...valid, phone: "+91 98250 09661" }).phone).toBeUndefined();
    expect(validateEnquiry({ ...valid, phone: "12ab" }).phone).toBeDefined();
    expect(validateEnquiry({ ...valid, phone: "123" }).phone).toBeDefined();
  });

  it("enforces message length bounds", () => {
    expect(validateEnquiry({ ...valid, message: "short" }).message).toBeDefined();
    expect(validateEnquiry({ ...valid, message: "x".repeat(2001) }).message).toBeDefined();
  });

  it("ignores surrounding whitespace", () => {
    expect(validateEnquiry({ ...valid, name: "   " }).name).toBeDefined();
  });
});

describe("buildEnquiryMailto", () => {
  it("addresses the company and encodes the enquiry", () => {
    const url = buildEnquiryMailto("j.b.brothers@hotmail.com", { ...valid, product: "ETO Sterilizer", phone: "" });
    expect(url.startsWith("mailto:j.b.brothers@hotmail.com?subject=")).toBe(true);
    const body = decodeURIComponent(url.split("&body=")[1]);
    expect(body).toContain("Name: Asha Patel");
    expect(body).toContain("Product of interest: ETO Sterilizer");
    expect(body).not.toContain("Phone:");
    expect(decodeURIComponent(url)).toContain("ETO Sterilizer");
  });
});
