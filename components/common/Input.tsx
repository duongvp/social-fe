import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    children?: React.ReactNode,
}

const Input = ({ children, ...props }: InputProps) => {
    return (
        <input {...props}>
            {children}
        </input>
    );
}

export default Input;
