import { describe, expect, it } from "vitest";
import { company, whatsappUrl } from "@/lib/company";

describe("Confirmed company information", () => {
  it("uses the confirmed Google rating", () => { expect(company.rating).toBe(5.0); });
  it("uses the confirmed Google review count", () => { expect(company.reviewCount).toBe(7); });
  it("sends quotes to the confirmed WhatsApp number", () => { expect(new URL(whatsappUrl()).pathname).toBe("/5547984504024"); });
  it("includes the selected service in the quote message", () => { expect(new URL(whatsappUrl("pintura")).searchParams.get("text")).toBe("Olá! Gostaria de solicitar um orçamento para serviços de pintura."); });
});