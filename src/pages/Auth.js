import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { AuthContext } from '../config/AuthContext';

function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: ''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const validateForm = () => {
        const newErrors = {};
        
        // Validation email
        if (!formData.email) {
            newErrors.email = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Format d\'email invalide';
        }

        // Validation mot de passe
        if (!formData.password) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }

        // Validation nom pour l'inscription
        if (!isLogin && !formData.name) {
            newErrors.name = 'Le nom est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            // Simuler une requête API
            await new Promise(resolve => setTimeout(resolve, 1000));

            const userData = {
                name: isLogin ? 'Utilisateur' : formData.name,
                email: formData.email,
                // Ne jamais stocker le mot de passe en clair dans une vraie application
            };

            login(userData);
            navigate('/dashboard', { replace: true });
        } catch (error) {
            setErrors({ 
                submit: 'Une erreur est survenue. Veuillez réessayer.'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Effacer l'erreur du champ modifié
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    return (
        <PageContainer>
            <AuthContainer>
                <AuthCard>
                    <LogoContainer>
                        <Logo>📚</Logo>
                        <LogoText>UniShare</LogoText>
                    </LogoContainer>

                    <Title>{isLogin ? 'Connexion' : 'Inscription'}</Title>
                    <Subtitle>
                        {isLogin 
                            ? 'Connectez-vous pour accéder à votre espace'
                            : 'Créez votre compte pour commencer'}
                    </Subtitle>

                    <Form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <FormGroup>
                                <Label htmlFor="name">Nom</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Votre nom"
                                    error={errors.name}
                                    disabled={loading}
                                />
                                {errors.name && <ErrorText>{errors.name}</ErrorText>}
                            </FormGroup>
                        )}

                        <FormGroup>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="votre@email.com"
                                error={errors.email}
                                disabled={loading}
                                autoComplete="email"
                            />
                            {errors.email && <ErrorText>{errors.email}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label htmlFor="password">Mot de passe</Label>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                error={errors.password}
                                disabled={loading}
                                autoComplete={isLogin ? "current-password" : "new-password"}
                            />
                            {errors.password && <ErrorText>{errors.password}</ErrorText>}
                        </FormGroup>

                        {errors.submit && (
                            <ErrorMessage>{errors.submit}</ErrorMessage>
                        )}

                        <SubmitButton 
                            type="submit" 
                            disabled={loading}
                        >
                            {loading ? (
                                <LoadingSpinner>⌛</LoadingSpinner>
                            ) : (
                                isLogin ? 'Se connecter' : 'S\'inscrire'
                            )}
                        </SubmitButton>

                        <Divider>
                            <DividerLine />
                            <DividerText>ou</DividerText>
                            <DividerLine />
                        </Divider>

                        <SwitchModeButton
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setErrors({});
                                setFormData({ email: '', password: '', name: '' });
                            }}
                            disabled={loading}
                        >
                            {isLogin 
                                ? 'Créer un nouveau compte' 
                                : 'Déjà un compte ? Connectez-vous'}
                        </SwitchModeButton>
                    </Form>
                </AuthCard>
            </AuthContainer>
        </PageContainer>
    );
}

// Styled Components améliorés
const PageContainer = styled.div`
    min-height: 100vh;
    display: flex;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

const AuthContainer = styled.div`
    width: 100%;
    max-width: 450px;
    margin: auto;
    padding: 2rem;
`;

const AuthCard = styled.div`
    background: white;
    border-radius: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
    padding: 2.5rem;
`;

const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
`;

const Logo = styled.div`
    font-size: 2.5rem;
`;

const LogoText = styled.div`
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(to right, #8e2de2, #4a00e0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
`;

const Title = styled.h1`
    text-align: center;
    font-size: 1.875rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.75rem;
`;

const Subtitle = styled.p`
    text-align: center;
    color: #6b7280;
    font-size: 0.875rem;
    margin-bottom: 2rem;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const Label = styled.label`
    font-size: 0.875rem;
    font-weight: 500;
    color: #374151;
`;

const Input = styled.input`
    padding: 0.75rem;
    border: 2px solid ${props => props.error ? '#ef4444' : '#e5e7eb'};
    border-radius: 0.75rem;
    font-size: 1rem;
    transition: all 0.2s;

    &:focus {
        outline: none;
        border-color: #8e2de2;
        box-shadow: 0 0 0 3px rgba(142, 45, 226, 0.1);
    }

    &:disabled {
        background-color: #f9fafb;
        cursor: not-allowed;
    }
`;

const ErrorText = styled.span`
    color: #ef4444;
    font-size: 0.75rem;
`;

const ErrorMessage = styled.div`
    text-align: center;
    color: #ef4444;
    font-size: 0.875rem;
    padding: 0.75rem;
    background-color: #fee2e2;
    border-radius: 0.5rem;
`;

const SubmitButton = styled.button`
    padding: 0.875rem;
    background: linear-gradient(to right, #8e2de2, #4a00e0);
    color: white;
    border: none;
    border-radius: 0.75rem;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 4px 6px rgba(142, 45, 226, 0.2);
    }

    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`;

const LoadingSpinner = styled.span`
    animation: spin 1s linear infinite;
    display: inline-block;

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

const Divider = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.5rem 0;
`;

const DividerLine = styled.div`
    flex: 1;
    height: 1px;
    background-color: #e5e7eb;
`;

const DividerText = styled.span`
    color: #6b7280;
    font-size: 0.875rem;
`;

const SwitchModeButton = styled.button`
    background: none;
    border: none;
    color: #8e2de2;
    font-weight: 500;
    font-size: 0.875rem;
    cursor: pointer;
    transition: color 0.2s;

    &:hover:not(:disabled) {
        color: #4a00e0;
        text-decoration: underline;
    }

    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`;

export default Auth;