import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const Blog = () => {
  return (
    <InfoPage
      title="Blog &amp; Tips"
      intro="Short, practical tips for keeping a habit going."
    >
      <InfoCard title="Make the first step very small">
        <p>
          &quot;Read one page&quot; is easier to start than &quot;read for an
          hour&quot;. On a busy day you can still do it, and on a good day you
          will often do more.
        </p>
      </InfoCard>
      <InfoCard title="Tie it to something you already do">
        <p>
          Pick a moment that happens every day, such as making tea or brushing
          your teeth, and do the new habit straight after it. The old routine
          becomes your reminder.
        </p>
      </InfoCard>
      <InfoCard title="What to do when you miss a day">
        <p>
          Missing one day is normal. Your streak will start again, but the days
          you completed still count towards your 30-day progress. Make the next
          day your only goal.
        </p>
      </InfoCard>
      <InfoCard title="Track fewer habits">
        <p>
          Start with one or two habits. Add another when the first ones feel
          easy, because a long list is harder to finish every day.
        </p>
      </InfoCard>
      <InfoButton to="/habit-guide">Read the habit building guide</InfoButton>
    </InfoPage>
  );
};

export default Blog;
