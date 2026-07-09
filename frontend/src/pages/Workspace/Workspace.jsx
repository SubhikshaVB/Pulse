import "./Workspace.css";

import DeveloperScore from "../../components/DeveloperScore/DeveloperScore";
import AIInsight from "../../components/AIInsight/AIInsight";
import LanguageChart from "../../components/LanguageChart/LanguageChart";
import RepositoryList from "../../components/RepositoryList/RepositoryList";
import RecruiterVerdict from "../../components/RecruiterVerdict/RecruiterVerdict";
import PulseSignature from "../../components/PulseSignature/PulseSignature";
import RecruiterSummary from "../../components/RecruiterSummary/RecruiterSummary";
import DashboardGrid from "../../components/DashboardGrid/DashboardGrid";
import CareerDNA from "../../components/CareerDNA/CareerDNA";
import CareerRoadmap from "../../components/CareerRoadmap/CareerRoadmap";
import StrengthMeter from "../../components/StrengthMeter/StrengthMeter";

function Workspace({ profile }) {
  return (
    <div className="workspace">

      <h2>Developer Report</h2>

      <div className="profile-card">

        <img
          src={profile.avatar}
          alt={profile.name}
          className="avatar"
        />

        <div>
          <h3>{profile.name}</h3>
          <p>GitHub Profile Analysis</p>
        </div>

      </div>

      <div className="stats">

        <div className="stat-card">
          <span>Repositories</span>
          <h3>{profile.repos}</h3>
        </div>

        <div className="stat-card">
          <span>Followers</span>
          <h3>{profile.followers}</h3>
        </div>

        <div className="stat-card">
          <span>Following</span>
          <h3>{profile.following}</h3>
        </div>

        <div className="stat-card">
          <span>Public Gists</span>
          <h3>{profile.gists}</h3>
        </div>

      </div>

      <DashboardGrid>

        <DeveloperScore profile={profile} />

        <PulseSignature profile={profile} />

        <AIInsight profile={profile} />

        <RecruiterSummary profile={profile} />

        <CareerDNA profile={profile} />

        <StrengthMeter profile={profile} />

        <CareerRoadmap profile={profile} />
        
        <LanguageChart profile={profile} />

        <RecruiterVerdict profile={profile} />

      </DashboardGrid>

      <RepositoryList profile={profile} />

    </div>
  );
}

export default Workspace;