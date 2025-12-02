-- Fix for 'deleted' column in users table
-- Run this SQL script if you get the "Field 'deleted' doesn't have a default value" error

-- Option 1: Add default value to the column
ALTER TABLE users MODIFY COLUMN deleted BOOLEAN DEFAULT FALSE;

-- Option 2: If the column doesn't exist, create it
-- ALTER TABLE users ADD COLUMN deleted BOOLEAN DEFAULT FALSE;

-- Update existing records to set deleted = false
UPDATE users SET deleted = FALSE WHERE deleted IS NULL;

