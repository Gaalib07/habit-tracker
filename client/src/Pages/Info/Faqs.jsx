import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const Faqs = () => {
  return (
    <InfoPage
      title="FAQs"
      intro="Answers to common questions."
    >
      <InfoCard title="Is HabitTracker free?">
        <p>
          Yes. There are no paid plans, and we never ask for a card.
        </p>
      </InfoCard>
      <InfoCard title="Can other people see my habits?">
        <p>
          Yes. Every habit appears on the public habits page together with the
          name of the person who added it. Your email address is not shown.
          Don&apos;t add anything you want to keep private. Only you can edit,
          delete or complete your habits.
        </p>
      </InfoCard>
      <InfoCard title="Why can't I log in after signing up?">
        <p>
          You need to confirm your email first. Open the link we sent you, and
          check your spam folder if you can&apos;t find it. Logging in again
          sends a new link.
        </p>
      </InfoCard>
      <InfoCard title="How is my streak counted?">
        <p>
          It is the number of days in a row that you marked the habit complete.
          Days change at midnight UTC, which may not be midnight where you live.
        </p>
      </InfoCard>
      <InfoCard title="Can I mark a habit complete for yesterday?">
        <p>
          No. You can only mark a habit complete for today, once a day.
        </p>
      </InfoCard>
      <InfoCard title="Do you send reminders?">
        <p>
          Not yet. An alarm on your phone works well for now.
        </p>
      </InfoCard>
      <InfoCard title="Why is the first page sometimes slow?">
        <p>
          The server goes to sleep when nobody is using it. The first visit
          after that can take up to a minute.
        </p>
      </InfoCard>
      <InfoButton to="/how-it-works">See how it works</InfoButton>
    </InfoPage>
  );
};

export default Faqs;
