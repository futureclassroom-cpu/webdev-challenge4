function calculateScreenTime() {
  const age = document.getElementById("age").value;
  const device = document.getElementById("device").value;

  const resultSection = document.getElementById("result");
  const timeResult = document.getElementById("timeResult");
  const explanation = document.getElementById("explanation");

  if (!age || !device) {
    alert("Please select both age group and device.");
    return;
  }

  let recommendedTime = "";
  let reason = "";

  switch (age) {
    case "kids":
      recommendedTime = "Up to 1 hour per day";
      reason =
        "For early childhood, limited screen exposure is recommended to support cognitive development, sleep quality, and real-world interaction.";
      break;

    case "children":
      recommendedTime = "1 to 2 hours per day";
      reason =
        "At this age, controlled screen time helps maintain attention, eye health, and encourages physical activity.";
      break;

    case "teen":
      recommendedTime = "2 to 4 hours per day";
      reason =
        "Teenagers can tolerate longer screen usage, but balance is important to protect mental well-being, focus, and sleep patterns.";
      break;

    case "youngAdult":
      recommendedTime = "4 to 6 hours per day";
      reason =
        "For young adults, screen time is often unavoidable. Healthy usage depends on regular breaks, posture, and limiting non-essential screen exposure.";
      break;

    case "adult":
      recommendedTime = "6 to 8 hours per day";
      reason =
        "Adults commonly use screens for work and daily tasks. Maintaining eye care, physical movement, and screen breaks is key to long-term health.";
      break;
  }

  if (device === "tv") {
    reason +=
      " Passive screen activities such as television viewing or gaming should be moderated, especially when used for long durations without breaks.";
  }

  timeResult.textContent = recommendedTime;
  explanation.textContent = reason;
  resultSection.classList.remove("hidden");
}
