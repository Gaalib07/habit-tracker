import React from "react";
import InfoPage, {
  InfoButton,
  InfoCard,
} from "../../Components/InfoPage/InfoPage";

const HowItWorks = () => {
  return (
    <InfoPage
      title="How It Works"
      intro="Five steps take you from a new account to your first streak."
    >
      <InfoCard title="1. Create an account">
        <p>
          Sign up with your email and password, then open the link we send you
          to confirm your email. You can also log in with Google.
        </p>
      </InfoCard>
      <InfoCard title="2. Add a habit">
        <p>
          Open Add Habit and enter a title, a description, a category and a
          time. You can add an image link too.
        </p>
      </InfoCard>
      <InfoCard title="3. Mark it complete each day">
        <p>
          Open My Habits and press Complete when you have done a habit. Each
          habit can be marked once a day.
        </p>
      </InfoCard>
      <InfoCard title="4. Follow your streak">
        <p>
          Your streak grows for every day in a row that you complete a habit. If
          you miss a day, it starts again from one the next time you complete
          it.
        </p>
      </InfoCard>
      <InfoCard title="5. See your progress">
        <p>
          The charts under My Habits show your progress and compare your
          streaks. Open a habit to see how much of the last 30 days you
          completed.
        </p>
      </InfoCard>
      <InfoButton to="/add-habit">Add a habit</InfoButton>
    </InfoPage>
  );
};

export default HowItWorks;
