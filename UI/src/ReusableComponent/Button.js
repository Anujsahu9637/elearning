import React from 'react'

const Button = (props) => {
    const { className, disabled, type, style, children, onClick, title } = props;

    return (
        <div
            title={title}
            className={className}
            disabled={disabled}
            type={type}
            style={style}
            children={children}
            onClick={onClick}
        >{children}</div>
    )
}

export default Button