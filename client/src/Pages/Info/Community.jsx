import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const Community = () => {
  return (
    <InfoPage
      title="Community Forum"
      intro="We don't have a discussion forum yet. Here is what you can do for now."
    >
      <InfoCard title="Get ideas from other people">
        <p>
          Every habit added to HabitTracker appears on the public habits page.
          You can search it by name and filter it by category.
        </p>
      </InfoCard>
      <InfoCard title="Ask a question or report a problem">
        <p>
          <a
            href="https://github.com/Gaalib07/habit-tracker/issues"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-green-700 underline"
          >
            Open an issue on GitHub
          </a>{" "}
          (you need a GitHub account, and posts there are public).
        </p>
      </InfoCard>
      <InfoButton to="/brows-public-habits">Browse public habits</InfoButton>
    </InfoPage>
  );
};

export default Community;
