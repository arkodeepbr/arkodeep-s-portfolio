import { describe, expect, it } from "vitest";

import { profile, projects, slides } from "@/data/portfolio";

describe("portfolio content", () => {
  it("shows slides in the requested order", () => {
    expect(slides.map((s) => s.id)).toEqual([
      "home",
      "about",
      "education",
      "experience",
      "projects",
      "achievements",
      "skills",
      "contact",
    ]);
  });

  it("features only the Hack4Soc 3.0 project", () => {
    expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual(["hack4soc"]);
  });

  it("dates the Paytm AI Hackathon project Oct 2026 and links its repo", () => {
    const paytm = projects.find((p) => p.id === "paytm");
    expect(paytm?.date).toBe("Oct 2026");
    expect(paytm?.repo).toBe("https://github.com/arkodeepbr/ai-business-partner-for-merchants");
  });

  it("points the profile photo at /profile.jpg and has it switched on", () => {
    expect(profile.profileImage).toBe("/profile.jpg");
    expect(profile.showProfilePhoto).toBe(true);
  });
});
