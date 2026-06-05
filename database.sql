-- Create Database
CREATE DATABASE IF NOT EXISTS campus_hiring;

USE campus_hiring;

-- Notifications Table
CREATE TABLE notifications (

    id INT PRIMARY KEY AUTO_INCREMENT,

    title VARCHAR(255) NOT NULL,

    message TEXT NOT NULL,

    type ENUM(
        'Placement',
        'Result',
        'Event'
    ) NOT NULL,

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- Sample Data

INSERT INTO notifications
(
    title,
    message,
    type
)
VALUES

(
    'Amazon Hiring Drive',
    'Applications are open for Amazon Internship',
    'Placement'
),

(
    'Coding Test Result',
    'Results are available on the portal',
    'Result'
),

(
    'Cyber Security Workshop',
    'Workshop starts tomorrow at 10 AM',
    'Event'
);