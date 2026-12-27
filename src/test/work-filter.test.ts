import { describe, expect, it } from "vitest";
import { projects, projectsForService } from "@/lib/content";

describe("Work page filter", () => {
  it("shows only projects that used the chosen service", () => {
    const names = projectsForService("brand-identity").map((p) => p.name);
    expect(names).toEqual(["Halden", "Maison Verre", "Kilo"]);
  });

  it("shows every project without a filter or with an unknown one", () => {
    expect(projectsForService(undefined)).toHaveLength(projects.length);
    expect(projectsForService("nope")).toHaveLength(projects.length);
  });
});
