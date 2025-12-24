import React from 'react';
import Radio from '../Style/Radio';
import styled from 'styled-components';

// Données mockées (à déplacer vers un fichier séparé plus tard)
const recentActivities = [
    { id: 1, type: 'upload', file: 'Cours_Math.pdf', matiere: 'Mathématiques', date: '23/06/2025' },
    { id: 2, type: 'download', file: 'TP_Physique.pdf', matiere: 'Physique', date: '22/06/2025' },
    // Ajoutez d'autres activités...
];

const favoriteSubjects = [
    { id: 1, name: 'Mathématiques', filesCount: 15, lastUpdate: '23/06/2025' },
    { id: 2, name: 'Physique', filesCount: 10, lastUpdate: '22/06/2025' },
    // Ajoutez d'autres matières...
];

const Dashboard = () => {
    return (
        <DashboardWrapper>
            <Navigation>
                <Radio />
            </Navigation>
            <MainContent>
                <DashboardContainer>
                    <WelcomeSection>
                        <WelcomeText>
                            <h1>Bienvenue, alolo 👋</h1>
                            <p>Voici un résumé de vos activités récentes</p>
                        </WelcomeText>
                        <StatsContainer>
                            <StatCard>
                                <StatIcon>📚</StatIcon>
                                <StatInfo>
                                    <StatValue>25</StatValue>
                                    <StatLabel>Documents</StatLabel>
                                </StatInfo>
                            </StatCard>
                            {/* ... autres StatCards ... */}
                        </StatsContainer>
                    </WelcomeSection>

                    {/* ... reste du JSX ... */}
                </DashboardContainer>
            </MainContent>
        </DashboardWrapper>
    );
}

// Styled Components
const DashboardWrapper = styled.div`
    display: flex;
    min-height: 100vh;
`;

const Navigation = styled.nav`
    padding: 1rem;
    background-color: #f8f9fa;
    border-right: 1px solid #e9ecef;
`;

const MainContent = styled.main`
    flex: 1;
    padding: 2rem;
`;

const DashboardContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
`;

const WelcomeSection = styled.section`
    margin-bottom: 2rem;
`;

const WelcomeText = styled.div`
    margin-bottom: 1.5rem;
    h1 {
        font-size: 2rem;
        margin-bottom: 0.5rem;
    }
    p {
        color: #6c757d;
    }
`;

const StatsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
`;

const StatCard = styled.div`
    background: white;
    padding: 1.5rem;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
`;

const StatIcon = styled.div`
    font-size: 2rem;
    margin-right: 1rem;
`;

const StatInfo = styled.div``;

const StatValue = styled.div`
    font-size: 1.5rem;
    font-weight: bold;
`;

const StatLabel = styled.div`
    color: #6c757d;
`;

const DashboardGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
`;

const DashboardCard = styled.div`
    background: white;
    border-radius: 10px;
    padding: 1.5rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const CardHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    h2 {
        font-size: 1.25rem;
        margin: 0;
    }
`;

const ViewAllButton = styled.button`
    background: none;
    border: none;
    color: #007bff;
    cursor: pointer;
    &:hover {
        text-decoration: underline;
    }
`;

const ActivityList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const ActivityItem = styled.div`
    display: flex;
    align-items: center;
    padding: 0.75rem;
    border-radius: 8px;
    background: #f8f9fa;
`;

const ActivityIcon = styled.div`
    font-size: 1.25rem;
    margin-right: 1rem;
`;

const ActivityContent = styled.div`
    flex: 1;
`;

const ActivityTitle = styled.div`
    font-weight: 500;
`;

const ActivityDetails = styled.div`
    color: #6c757d;
    font-size: 0.875rem;
`;

const SubjectsList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const SubjectItem = styled.div`
    display: flex;
    align-items: center;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 8px;
`;

const SubjectIcon = styled.div`
    font-size: 1.5rem;
    margin-right: 1rem;
`;

const SubjectContent = styled.div`
    flex: 1;
`;

const SubjectName = styled.div`
    font-weight: 500;
`;

const SubjectDetails = styled.div`
    color: #6c757d;
    font-size: 0.875rem;
`;

const SubjectActions = styled.div``;

const ActionButton = styled.button`
    background: #007bff;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 5px;
    cursor: pointer;
    &:hover {
        background: #0056b3;
    }
`;

const QuickActionsCard = styled(DashboardCard)`
    grid-column: 1 / -1;
`;

const QuickActionGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
`;

const QuickActionButton = styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem;
    background: #f8f9fa;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
        background: #e9ecef;
    }
`;

const ActionIcon = styled.div`
    font-size: 1.5rem;
`;

export default Dashboard;