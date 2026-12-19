import { describe, expect, it } from "vitest";

import { profile, projects, slides } from "@/data/portfolio";

describe("portfolio content", () => {
  it("shows slides in the requested order", () => {
    expect(slides.map((s) => s.id)).toEqual([
      "home",
      "about",
      "skills",
      "projects",
      "achievements",
      "contact",
    ]);
  });

  it("features only the Hack4Soc 3.0 project", () => {
    expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual(["hack4soc"]);
  });

  it("links only verified public project repositories", () => {
    const hack4soc = projects.find((p) => p.id === "hack4soc");
    const paytm = projects.find((p) => p.id === "paytm");
    expect(hack4soc?.repo).toBe("https://github.com/arkodeepbr/Fit-sense-ai");
    expect(paytm?.date).toBe("Oct 2026");
    expect(paytm?.repo).toBeUndefined();
  });

  it("points the profile photo at /profile.png and has it switched on", () => {
    expect(profile.profileImage).toBe("/profile.png");
    expect(profile.showProfilePhoto).toBe(true);
  });
});
