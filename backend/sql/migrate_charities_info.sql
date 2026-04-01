ALTER TABLE charities ADD COLUMN category VARCHAR(50) DEFAULT 'General';
ALTER TABLE charities ADD COLUMN upcoming_events TEXT;