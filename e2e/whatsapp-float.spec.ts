import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 375, height: 812 },
  { width: 1280, height: 800 },
]) {
  test(`WhatsApp shortcut is reachable without overlapping the assistant at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const whatsapp = page.getByRole("link", { name: "Chat with Cyber Elias Academy on WhatsApp" });
    await expect(whatsapp).toBeVisible();
    await expect(whatsapp).toHaveAttribute("href", /https:\/\/wa\.me\/2349058628386\?text=/);
    await expect(whatsapp).toHaveAttribute("target", "_blank");
    const assistant = page.getByRole("button", { name: "Ask the CEA assistant a question" });
    if (await assistant.isVisible()) {
      const waBox = await whatsapp.boundingBox();
      const assistantBox = await assistant.boundingBox();
      expect(waBox).not.toBeNull();
      expect(assistantBox).not.toBeNull();
      expect(assistantBox!.y + assistantBox!.height).toBeLessThanOrEqual(waBox!.y);
    }
  });
}

test("WhatsApp shortcut stays off the application form", async ({ page }) => {
  await page.goto("/apply");
  await expect(
    page.getByRole("link", { name: "Chat with Cyber Elias Academy on WhatsApp" }),
  ).toHaveCount(0);
});
