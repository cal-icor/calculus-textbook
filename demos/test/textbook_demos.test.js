import { describe, expect, it } from "vitest";

import { accumulationValue } from "../src/demos/accumulation.js";
import { antiderivativeValue } from "../src/demos/antiderivative_family.js";
import { areaSlice } from "../src/demos/area_between_curves.js";
import { derivativeFor } from "../src/demos/derivative_rules.js";
import { derivativeBehavior } from "../src/demos/derivative_signs.js";
import { circlePoint } from "../src/demos/implicit_circle.js";
import { bandContains } from "../src/demos/epsilon_delta.js";
import { exponentialLogPoints } from "../src/demos/exponential_log.js";
import { familyValue } from "../src/demos/function_families.js";
import { transformedValue } from "../src/demos/function_transformations.js";
import { inversePoint } from "../src/demos/inverse_explorer.js";
import { answerIsCorrect } from "../src/demos/knowledge_check.js";
import { ladderRates } from "../src/demos/related_rates_ladder.js";
import { linearApproximation } from "../src/demos/linear_approximation.js";
import { sampleNear } from "../src/demos/limit_explorer.js";
import { meanValuePoints } from "../src/demos/mean_value.js";
import { rectangleModel } from "../src/demos/optimization_rectangle.js";
import { riemannSum } from "../src/demos/riemann_sums.js";
import { secantSlope } from "../src/demos/secant_tangent.js";
import { squeezedValue } from "../src/demos/squeeze_theorem.js";
import { substitutionExample } from "../src/demos/substitution.js";
import { crossSectionArea, diskArea } from "../src/demos/volume_slices.js";

describe("function transformations", () => {
  it("applies shifts and scaling in the documented order", () => {
    expect(transformedValue("quadratic", 3, { a: 2, b: 1, h: 1, k: -1 })).toBe(7);
  });
});

describe("function family visualizer", () => {
  it("evaluates exponential and periodic families", () => {
    expect(familyValue("exponential", 3)).toBe(8);
    expect(familyValue("sine", Math.PI / 2)).toBeCloseTo(2);
  });
});

describe("exponential and logarithm visualizer", () => {
  it("shows inverse points with swapped coordinates", () => {
    expect(exponentialLogPoints("2", 3)).toEqual({
      exponential: [3, 8],
      logarithm: [8, 3],
    });
  });
});

describe("inverse explorer", () => {
  it("reflects points by swapping coordinates", () => {
    expect(inversePoint("linear", 2)).toEqual({
      original: [2, 5],
      reflected: [5, 2],
    });
  });
});

describe("knowledge check", () => {
  it("normalizes fill-in answers and checks checkbox sets", () => {
    expect(answerIsCorrect({ accepted: ["x^2"] }, " x² ")).toBe(true);
    expect(answerIsCorrect(
      { type: "checkbox", answer: ["factor", "domain"] },
      ["domain", "factor"],
    )).toBe(true);
  });
});

describe("limit explorer", () => {
  it("samples both sides of a removable hole", () => {
    expect(sampleNear("hole", 1, 0.01)).toEqual({
      left: 1.99,
      right: 2.01,
    });
  });
});

describe("epsilon delta explorer", () => {
  it("accepts and rejects delta windows for a linear limit", () => {
    expect(bandContains("linear", 1, 0.4)).toBe(true);
    expect(bandContains("linear", 1, 0.6)).toBe(false);
  });

  it("cannot fit a jump into a narrow band", () => {
    expect(bandContains("jump", 0.5, 0.01)).toBe(false);
  });
});

describe("squeeze theorem explorer", () => {
  it("keeps the oscillating function inside the absolute-value bounds", () => {
    for (const x of [-0.5, -0.1, 0, 0.1, 0.5]) {
      expect(Math.abs(squeezedValue(x))).toBeLessThanOrEqual(Math.abs(x) + 1e-12);
    }
  });
});

describe("secant tangent explorer", () => {
  it("approaches the quadratic tangent slope", () => {
    expect(secantSlope("quadratic", 1, 0.0001)).toBeCloseTo(2, 3);
  });

  it("shows conflicting one-sided slopes at the absolute-value corner", () => {
    expect(secantSlope("absolute", 0, 0.1)).toBe(1);
    expect(secantSlope("absolute", 0, -0.1)).toBe(-1);
  });
});

describe("derivative rules explorer", () => {
  it("returns the chain-rule example", () => {
    expect(derivativeFor("chain")).toBe("cos(x²) · 2x");
  });
});

describe("implicit differentiation explorer", () => {
  it("computes a circle point and tangent slope", () => {
    const point = circlePoint(5, 45);
    expect(point.x).toBeCloseTo(5 / Math.sqrt(2));
    expect(point.y).toBeCloseTo(5 / Math.sqrt(2));
    expect(point.slope).toBeCloseTo(-1);
  });
});

describe("related rates explorer", () => {
  it("computes the 6-8-10 ladder snapshot", () => {
    expect(ladderRates(10, 6, 1)).toEqual({ y: 8, dydt: -0.75 });
  });
});

describe("Mean Value Theorem explorer", () => {
  it("finds the quadratic midpoint", () => {
    const result = meanValuePoints("quadratic", -1, 2);
    expect(result.slope).toBe(1);
    expect(result.points).toEqual([0.5]);
  });
});

describe("derivative signs explorer", () => {
  it("identifies increasing and concave-up behavior", () => {
    expect(derivativeBehavior("cubic", 2)).toMatchObject({
      direction: "increasing",
      concavity: "concave up",
    });
  });
});

describe("antiderivative family explorer", () => {
  it("applies the integration constant as a vertical shift", () => {
    expect(antiderivativeValue("linear", 2, 3)).toBe(7);
  });
});

describe("Riemann sum explorer", () => {
  it("approaches the quadratic integral with midpoint sums", () => {
    expect(riemannSum("quadratic", "midpoint", 1000)).toBeCloseTo(8 / 3, 5);
  });
});

describe("accumulation explorer", () => {
  it("evaluates accumulated signed area", () => {
    expect(accumulationValue("linear", 2)).toBe(0);
    expect(accumulationValue("sine", Math.PI)).toBeCloseTo(2);
  });
});

describe("volume slice explorer", () => {
  it("computes disk area from the curve height", () => {
    expect(diskArea("line", 2)).toBeCloseTo(4 * Math.PI);
  });

  it("compares multiple cross-section formulas", () => {
    expect(crossSectionArea("square", 3)).toBe(9);
    expect(crossSectionArea("washer", 2)).toBeCloseTo(8 * Math.PI);
  });
});

describe("linear approximation explorer", () => {
  it("reports actual value, tangent estimate, and signed error", () => {
    const result = linearApproximation("square_root", 4, 4.5);
    expect(result.estimate).toBe(2.125);
    expect(result.error).toBeCloseTo(Math.sqrt(4.5) - 2.125);
  });
});

describe("optimization explorer", () => {
  it("finds the maximum-area rectangle for a fixed perimeter", () => {
    expect(rectangleModel(40, 6)).toEqual({
      length: 14,
      area: 84,
      maximizingWidth: 10,
      maximumArea: 100,
    });
  });
});

describe("substitution explorer", () => {
  it("tracks transformed bounds", () => {
    expect(substitutionExample("cosine").transformed).toBe("∫₁⁴ cos(u) du");
  });
});

describe("area between curves explorer", () => {
  it("produces equivalent vertical and horizontal slice lengths", () => {
    expect(areaSlice("vertical", 1).length).toBe(1);
    expect(areaSlice("horizontal", 1).length).toBe(0.5);
  });
});
