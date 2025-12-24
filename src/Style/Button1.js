import React from 'react';
import styled from 'styled-components';

const Button1 = ({ children, onClick, type = "button" }) => {
    return (
        <StyledWrapper>
            <button className="full-rounded" onClick={onClick} type={type}>
                <span>{children}</span>
                <div className="border full-rounded"></div>
            </button>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  button {
    min-width: 130px;
    padding: 10px 20px;
    background: #6366f1;
    border: none;
    border-radius: 50px;
    color: white;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s ease;
  }

  button span {
    position: relative;
    z-index: 1;
  }

  button .border {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    border: 2px solid #6366f1;
    border-radius: 50px;
    transform: scale(1.3);
    opacity: 0;
    transition: all 0.3s ease;
  }

  button:hover {
    transform: scale(0.95);
  }

  button:hover .border {
    transform: scale(1);
    opacity: 1;
  }

  .full-rounded {
    border-radius: 50px;
  }
`;

export default Button1;