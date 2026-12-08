import { describe, expect, test } from "bun:test";

import { formatPrice } from "./price";

describe("formatPrice", () => {
  test("ราคาเต็มบาทลงท้าย .-", () => {
    expect(formatPrice("3590.00")).toBe("3,590.-");
    expect(formatPrice("99.00")).toBe("99.-");
    expect(formatPrice("1234567.00")).toBe("1,234,567.-");
  });

  test("มีสตางค์แสดงสองหลัก", () => {
    expect(formatPrice("159.50")).toBe("159.50");
    expect(formatPrice("10.5")).toBe("10.50");
  });

  test("ไม่มีทศนิยมก็ได้", () => {
    expect(formatPrice("250")).toBe("250.-");
  });
});
