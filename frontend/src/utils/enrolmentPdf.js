import { programmeFees } from "../data/paymentPlans";

/* Turns the rendered A4 form pages inside `container` into a PDF download.
   Each `.enrolment-page` becomes one A4 page. */
export async function downloadEnrolmentPdf(container, programmeSlug, planId, region) {
  const pages = [...container.querySelectorAll(".enrolment-page")];
  if (pages.length === 0) throw new Error("Form pages not rendered");

  const [{ toPng }, { jsPDF }] = await Promise.all([import("html-to-image"), import("jspdf")]);

  await Promise.all(
    [...container.querySelectorAll("img")].map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => {}))),
  );

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();

  for (const [index, page] of pages.entries()) {
    const image = await toPng(page, { pixelRatio: 2, backgroundColor: "#ffffff", skipFonts: true, cacheBust: true });
    if (index > 0) pdf.addPage();
    pdf.addImage(image, "PNG", 0, 0, width, height, undefined, "FAST");
  }

  const programme = programmeFees[programmeSlug];
  const plan = programme.plans.find((item) => item.id === planId);
  pdf.setProperties({ title: `ARINSA AI MINDS – ${programme.name} – ${plan.name} – Enrolment Form${region === "international" ? " (International)" : ""}`, author: "ARINSA AI MINDS" });
  pdf.save(`ARINSA_Enrolment_Form_${programme.name.replace(/\s+/g, "_")}_${plan.name.replace(/\s+/g, "_")}${region === "international" ? "_International" : ""}.pdf`);
}
