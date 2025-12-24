import React, { useState, useCallback, useRef } from 'react';
import styled from 'styled-components';

function ClassePage() {
    const [matieres, setMatieres] = useState([
        { id: 1, name: "Administration des BD", files: [] },
        { id: 2, name: " Technologies des réseaux sans fil", files: [] },
        { id: 3, name: "Réseaux multimédia", files: [] },
        { id: 4, name: "Virtualisation et conteneur", files: [] },
        { id: 5, name: "Virtualisation des réseaux", files: [] },
        { id: 6, name: " IA & Machine Learning", files: [] },
        { id: 7, name: "Déploiement services Cloud", files: [] },
        { id: 8, name: " Sécurité des Réseaux", files: [] },
        { id: 9, name: "Java", files: [] },
        { id: 10, name: " Anglais", files: [] },
        { id: 11, name: "Déploiement services Cloud", files: [] }
    ]);

    const [selectedMatiere, setSelectedMatiere] = useState(null);
    const [newMatiereName, setNewMatiereName] = useState('');
    const [showAddMatiereForm, setShowAddMatiereForm] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState(null);
    
    const fileInputRef = useRef(null);
    const dragCounter = useRef(0);

    // Gestion des types de fichiers autorisés
    const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
        'text/plain'
    ];

    const maxFileSize = 10 * 1024 * 1024; // 10MB

    const validateFile = (file) => {
        if (!allowedTypes.includes(file.type)) {
            throw new Error(`Type de fichier non supporté: ${file.name}`);
        }
        if (file.size > maxFileSize) {
            throw new Error(`Fichier trop volumineux: ${file.name}`);
        }
        return true;
    };

    const handleDragEnter = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounter.current++;
        if (dragCounter.current === 1) {
            setIsDragging(true);
        }
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounter.current--;
        if (dragCounter.current === 0) {
            setIsDragging(false);
        }
    }, []);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const processFiles = async (files) => {
        setError(null);
        setUploadProgress(0);
        
        const validFiles = [];
        for (const file of files) {
            try {
                validateFile(file);
                validFiles.push(file);
            } catch (err) {
                setError(err.message);
                return;
            }
        }

        // Simuler un upload avec progression
        for (let i = 0; i <= 100; i += 10) {
            setUploadProgress(i);
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        const newFiles = validFiles.map(file => ({
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            type: file.type,
            uploadDate: new Date().toLocaleString()
        }));

        setMatieres(prevMatieres =>
            prevMatieres.map(matiere =>
                matiere.id === selectedMatiere.id
                    ? { ...matiere, files: [...matiere.files, ...newFiles] }
                    : matiere
            )
        );

        setUploadProgress(0);
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounter.current = 0;
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0 && selectedMatiere) {
            processFiles(files);
        }
    }, [selectedMatiere]);

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0 && selectedMatiere) {
            processFiles(files);
        }
        // Réinitialiser l'input pour permettre la sélection du même fichier
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleAddMatiere = (e) => {
        e.preventDefault();
        const name = newMatiereName.trim();
        if (name && !matieres.some(m => m.name.toLowerCase() === name.toLowerCase())) {
            const newId = Math.max(...matieres.map(m => m.id), 0) + 1;
            setMatieres(prev => [...prev, { id: newId, name, files: [] }]);
            setNewMatiereName('');
            setShowAddMatiereForm(false);
        } else {
            setError('Cette matière existe déjà ou le nom est invalide');
        }
    };

    const deleteFile = (fileId) => {
        if (window.confirm('Voulez-vous vraiment supprimer ce fichier ?')) {
            setMatieres(prevMatieres =>
                prevMatieres.map(matiere =>
                    matiere.id === selectedMatiere.id
                        ? { ...matiere, files: matiere.files.filter(f => f.id !== fileId) }
                        : matiere
                )
            );
        }
    };

    return (
        <PageContainer>
            <Sidebar>
                <SidebarHeader>
                    <SidebarTitle className="text-2xl space-x-3">Matières</SidebarTitle>
                </SidebarHeader>

                {showAddMatiereForm ? (
                    <AddForm onSubmit={handleAddMatiere}>
                        <StyledInput
                            type="text"
                            value={newMatiereName}
                            onChange={(e) => setNewMatiereName(e.target.value)}
                            placeholder="Nom de la matière"
                            autoFocus
                        />
                        <ButtonGroup>
                            <ActionButton type="submit">Ajouter</ActionButton>
                            <ActionButton 
                                type="button" 
                                onClick={() => {
                                    setShowAddMatiereForm(false);
                                    setError(null);
                                }}
                            >
                                Annuler
                            </ActionButton>
                        </ButtonGroup>
                        {error && <ErrorMessage>{error}</ErrorMessage>}
                    </AddForm>
                ) : (
                    <MatieresList>
                        {matieres.map((matiere) => (
                            <MatiereItem
                                key={matiere.id}
                                isSelected={selectedMatiere?.id === matiere.id}
                                onClick={() => {
                                    setSelectedMatiere(matiere);
                                    setError(null);
                                }}
                            >
                                <MatiereTitle>{matiere.name}</MatiereTitle>
                                <FileCount>{matiere.files.length} fichiers</FileCount>
                            </MatiereItem>
                        ))}
                    </MatieresList>
                )}
            </Sidebar>

            <MainContent>
                {selectedMatiere ? (
                    <ContentContainer>
                        <ContentHeader>
                            <HeaderTitle>{selectedMatiere.name}</HeaderTitle>
                            <HeaderActions>
                                <ActionButton onClick={() => fileInputRef.current?.click()}>
                                    Ajouter des fichiers
                                </ActionButton>
                            </HeaderActions>
                        </ContentHeader>

                        <UploadZone
                            isDragging={isDragging}
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >
                            <UploadInput
                                ref={fileInputRef}
                                type="file"
                                multiple
                                onChange={handleFileSelect}
                                accept={allowedTypes.join(',')}
                            />

                        </UploadZone>


                        {error && <ErrorMessage>{error}</ErrorMessage>}

                        <FilesList>
                            {selectedMatiere.files.map(file => (
                                <FileItem key={file.id}>
                                    <FileInfo>
                                        <FileTypeIcon>{getFileIcon(file.type)}</FileTypeIcon>
                                        <FileDetails>
                                            <FileName>{file.name}</FileName>
                                            <FileMetadata>
                                                {formatFileSize(file.size)} • {file.uploadDate}
                                            </FileMetadata>
                                        </FileDetails>
                                    </FileInfo>
                                    <DeleteButton 
                                        onClick={() => deleteFile(file.id)}
                                        title="Supprimer"
                                    >
                                        ×
                                    </DeleteButton>
                                </FileItem>
                            ))}
                            {selectedMatiere.files.length === 0 && (
                                <EmptyMessage>
                                    Aucun fichier dans cette matière
                                </EmptyMessage>
                            )}
                        </FilesList>
                    </ContentContainer>
                ) : (
                    <EmptyState>
                        <p>Sélectionnez une matière pour gérer ses fichiers</p>
                    </EmptyState>
                )}
            </MainContent>
        </PageContainer>
    );
}

// Fonctions utilitaires
const getFileIcon = (type) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('word')) return '📝';
    if (type.includes('image')) return '🖼️';
    return '📎';
};

const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

// Styled Components
const PageContainer = styled.div`
    display: flex;
    min-height: 100vh;
    padding-top: 64px;
    background-color: #f8f9fa;
`;

const Sidebar = styled.div`
    width: 300px;
    background-color: white;
    min-height: calc(100vh - 64px);
    padding: 20px;
    border-right: 1px solid #e5e7eb;
    box-shadow: 2px 0 5px rgba(0,0,0,0.05);
`;

const SidebarHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid #e5e7eb;
`;

const SidebarTitle = styled.h2`
    font-size: 1.25rem;
    font-weight: 600;
    color: #374151;
`;

const ButtonContainer = styled.div`
    display: flex;
    gap: 0.5rem;
`;

const ActionButton = styled.button`
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: white;
    background: linear-gradient(to right, #8e2de2, #4a00e0);
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        opacity: 0.9;
        transform: translateY(-1px);
    }

    &:active {
        transform: translateY(0);
    }
`;

const MatieresList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const MatiereItem = styled.div`
    padding: 1rem;
    border-radius: 0.5rem;
    cursor: pointer;
    background-color: ${props => props.isSelected ? '#8e2de2' : 'white'};
    color: ${props => props.isSelected ? 'white' : '#374151'};
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    transition: all 0.2s ease;

    &:hover {
        transform: translateY(-1px);
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
`;

const MatiereTitle = styled.div`
    font-weight: 500;
    margin-bottom: 0.25rem;
`;

const FileCount = styled.div`
    font-size: 0.75rem;
    opacity: 0.8;
`;

const MainContent = styled.main`
    flex: 1;
    padding: 2rem;
    overflow-y: auto;
`;

const ContentContainer = styled.div`
    max-width: 900px;
    margin: 0 auto;
`;

const ContentHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
`;

const HeaderTitle = styled.h1`
    font-size: 1.5rem;
    font-weight: 600;
    color: #111827;
`;

const HeaderActions = styled.div`
    display: flex;
    gap: 1rem;
`;

const UploadZone = styled.div`
    border: 2px dashed ${props => props.isDragging ? '#8e2de2' : '#e5e7eb'};
    border-radius: 1rem;
    padding: 2rem;
    background-color: ${props => props.isDragging ? 'rgba(142, 45, 226, 0.05)' : 'white'};
    transition: all 0.2s ease;
    text-align: center;
    margin-bottom: 2rem;
`;

const UploadInput = styled.input`
    display: none;
`;

const UploadMessage = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: #6b7280;

    small {
        font-size: 0.75rem;
        opacity: 0.8;
    }
`;

const UploadIcon = styled.div`
    font-size: 2rem;
    margin-bottom: 0.5rem;
`;

const ProgressBar = styled.div`
    width: 100%;
    height: 4px;
    background-color: #e5e7eb;
    border-radius: 2px;
    margin-top: 1rem;
    overflow: hidden;
`;

const Progress = styled.div`
    height: 100%;
    background-color: #8e2de2;
    width: ${props => props.width}%;
    transition: width 0.3s ease;
`;

const FilesList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`;

const FileItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: white;
    border-radius: 0.5rem;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
`;

const FileInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const FileTypeIcon = styled.div`
    font-size: 1.5rem;
`;

const FileDetails = styled.div`
    display: flex;
    flex-direction: column;
`;

const FileName = styled.div`
    font-weight: 500;
    color: #374151;
`;

const FileMetadata = styled.div`
    font-size: 0.75rem;
    color: #6b7280;
`;

const DeleteButton = styled.button`
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #6b7280;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 0.25rem;
    line-height: 1;
    transition: all 0.2s ease;

    &:hover {
        color: #ef4444;
        background-color: rgba(239, 68, 68, 0.1);
    }
`;

const EmptyMessage = styled.div`
    text-align: center;
    color: #6b7280;
    padding: 2rem;
`;

const EmptyState = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #6b7280;
`;

const ErrorMessage = styled.div`
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.5rem;
    text-align: center;
`;

const AddForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const StyledInput = styled.input`
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    
    &:focus {
        outline: none;
        border-color: #8e2de2;
        box-shadow: 0 0 0 2px rgba(142, 45, 226, 0.1);
    }
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 0.5rem;
`;

export default ClassePage;