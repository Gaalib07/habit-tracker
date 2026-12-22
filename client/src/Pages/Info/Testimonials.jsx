import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const Testimonials = () => {
  return (
    <InfoPage
      title="Testimonials"
      intro="We don't have any testimonials yet, and we won't make them up."
    >
      <InfoCard title="Be the first">
        <p>
          Have you used HabitTracker? Tell us what helped and what could be
          better. With your permission, we would love to share your words here.
        </p>
        <p>
          <a
            href="https://github.com/Gaalib07/habit-tracker/issues"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-green-700 underline"
          >
            Share your feedback on GitHub
          </a>{" "}
          (you need a GitHub account, and posts there are public).
        </p>
      </InfoCard>
      <InfoButton to="/brows-public-habits">See the habits people are building</InfoButton>
    </InfoPage>
  );
};

export default Testimonials;
