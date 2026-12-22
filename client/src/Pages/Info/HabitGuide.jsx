import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const HabitGuide = () => {
  return (
    <InfoPage
      title="Habit Building Guide"
      intro="A simple plan for choosing a habit, starting it and keeping it."
    >
      <InfoCard title="Choose one clear habit">
        <p>
          Write it so that you can answer yes or no at the end of the day.
          &quot;Walk for 10 minutes&quot; works better than &quot;be more
          active&quot;.
        </p>
      </InfoCard>
      <InfoCard title="Decide when and where">
        <p>
          Choose a time and a place, and use the time field when you add the
          habit. A plan like &quot;at 7:00, in the kitchen&quot; leaves less to
          decide later.
        </p>
      </InfoCard>
      <InfoCard title="Prepare the evening before">
        <p>
          Put your shoes by the door, or leave the book on your pillow. The less
          you have to set up, the easier it is to begin.
        </p>
      </InfoCard>
      <InfoCard title="Mark it straight away">
        <p>
          Press Complete as soon as you finish. HabitTracker doesn&apos;t send
          reminders, so set an alarm on your phone if you need one.
        </p>
      </InfoCard>
      <InfoCard title="Look back each week">
        <p>
          Check your charts once a week. If a habit is often missed, make it
          smaller or move it to a better time instead of giving up on it.
        </p>
      </InfoCard>
      <InfoButton to="/add-habit">Start your first habit</InfoButton>
    </InfoPage>
  );
};

export default HabitGuide;
