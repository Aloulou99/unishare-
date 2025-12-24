// src/pages/MembersPage.js
import React, { useState } from 'react';
import styled from 'styled-components';

import Input from "../Style/Input";
const MemberCard = styled.div`
  background-color: white;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  ${props => props.isActive ? `
    background-color: #DEF7EC;
    color: #03543F;
  ` : `
    background-color: #FDE8E8;
    color: #9B1C1C;
  `}
`;

const SearchWrapper = styled.div`
  margin-bottom: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
`;

const ModifiedInput = styled(Input)`
  .input {
    width: 400px; // Vous pouvez ajuster la largeur selon vos besoins
  }
`;

const MembersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const members = [
    { id: 1, name: 'Jean Dupont', email: 'jean@example.com', isActive: true },
    { id: 2, name: 'Marie Martin', email: 'marie@example.com', isActive: false },
    { id: 3, name: 'Pierre Durant', email: 'pierre@example.com', isActive: true },
  ];

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fonction pour gérer le changement de l'input
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Membres</h1>
      
      <SearchWrapper>
        <ModifiedInput 
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </SearchWrapper>

      <div className="space-y-4">
        {filteredMembers.map(member => (
          <MemberCard key={member.id}>
            <div>
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-gray-600">{member.email}</p>
            </div>
            <StatusBadge isActive={member.isActive}>
              {member.isActive ? 'Actif' : 'Inactif'}
            </StatusBadge>
          </MemberCard>
        ))}
      </div>
    </div>
  );
};

export default MembersPage;