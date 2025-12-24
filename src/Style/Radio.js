import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const Radio = () => {
    const location = useLocation();

    const menuItems = [
        {
            to: "/dashboard",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
            ),
            title: "Dashboard"
        },
        {
            to: "/classe",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
            ),
            title: "Cours"
        },
        {
            to: "/membre",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            ),
            title: "membres"
        }
    ];

    return (
        <StyledWrapper>
            <nav className="menu" aria-label="Menu principal">
                {menuItems.map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className={`link ${location.pathname === item.to ? 'active' : ''}`}
                        aria-label={item.title}
                    >
                        <span className="link-icon" aria-hidden="true">
                            {item.icon}
                        </span>
                        <span className="link-title">{item.title}</span>
                    </Link>
                ))}
            </nav>
        </StyledWrapper>
    );
};

const StyledWrapper = styled.div`
    .menu {
        padding: 0.5rem;
        background-color: #fff;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 25px 0 rgba(0, 0, 0, 0.075);
    }

    .link {
        display: flex;
        align-items: center;
        width: 200px;
        height: 50px;
        border-radius: 8px;
        position: relative;
        z-index: 1;
        overflow: hidden;
        transform-origin: center left;
        transition: all 0.3s ease;
        text-decoration: none;
        color: #666;
        padding: 0 1rem;
        background: none;
        border: none;
        cursor: pointer;
        font-family: inherit;
        font-size: inherit;
        text-align: left;

        &:before {
            position: absolute;
            z-index: -1;
            content: "";
            display: block;
            border-radius: 8px;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            background-color: #f8f9fa;
        }

        &:hover, &.active {
            color: #333;

            &:before {
                transform: translateX(0);
            }

            .link-icon svg {
                stroke: #007bff;
            }
        }

        &.active {
            background-color: #f8f9fa;
            font-weight: 500;
        }
    }

    .link-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        margin-right: 1rem;
        
        svg {
            transition: stroke 0.3s ease;
        }
    }

    .link-title {
        font-size: 0.9rem;
        white-space: nowrap;
    }

    @media (max-width: 768px) {
        .menu {
            flex-direction: row;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            border-radius: 15px 15px 0 0;
            padding: 0.75rem;
            justify-content: space-around;
        }

        .link {
            width: auto;
            flex-direction: column;
            height: auto;
            padding: 0.5rem;
            
            .link-icon {
                margin: 0 0 0.25rem 0;
            }

            .link-title {
                font-size: 0.75rem;
            }
        }
    }
`;

export default Radio;