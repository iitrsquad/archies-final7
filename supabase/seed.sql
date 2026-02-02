-- Seed Tables & Cabins
INSERT INTO tables (name, type, capacity, price_per_hour, description, features) VALUES
('Table 1', 'table', 4, 0, 'Cozy corner table perfect for small groups', '["Wi-Fi", "Charging Point"]'::jsonb),
('Table 2', 'table', 6, 0, 'Spacious table near the bar', '["Wi-Fi", "TV View"]'::jsonb),
('Cabin A - Romantic', 'cabin', 2, 500, 'Private cabin with ambient lighting, perfect for couples', '["AC", "Bluetooth Speaker", "Mood Lighting", "Privacy Curtains"]'::jsonb),
('Cabin B - Party', 'cabin', 6, 800, 'Larger cabin with music system for celebrations', '["AC", "Sound System", "LED Lights", "Privacy"]'::jsonb),
('Bar Counter', 'bar', 1, 0, 'Sit at the bar and chat with our bartenders', '["Direct Service", "Cocktail View"]'::jsonb);

-- Seed Menu Items
INSERT INTO menu_items (name, category, description, price, is_vegetarian, has_alcohol, is_budget_friendly, tags) VALUES
('Paneer Tikka', 'food', 'Grilled cottage cheese with spices', 280, true, false, true, '["Student Budget", "Couple Favorite"]'::jsonb),
('Chicken Wings', 'food', 'Crispy wings with BBQ sauce', 350, false, false, true, '["Best with Beer"]'::jsonb),
('Margherita Pizza', 'food', 'Classic cheese pizza', 320, true, false, true, '["Student Budget"]'::jsonb),
('Virgin Mojito', 'drinks', 'Refreshing mint mocktail', 150, true, false, true, '["Student Budget"]'::jsonb),
('Old Fashioned', 'cocktails', 'Whiskey-based classic cocktail', 450, true, true, false, '["Signature"]'::jsonb),
('Beer Bucket (5 bottles)', 'drinks', 'Assorted beer collection', 800, true, true, false, '["Party Special", "Best with Friends"]'::jsonb),
('Couple Combo', 'combos', 'Pasta + 2 Mocktails + Dessert', 650, true, false, true, '["Couple Favorite", "Value Deal"]'::jsonb);

-- Seed Events
INSERT INTO events (title, description, event_date, event_time) VALUES
('Live Music Night', 'Acoustic performances every Friday', CURRENT_DATE + INTERVAL '5 days', '20:00'),
('Student Nights', 'Special discounts for students with ID', CURRENT_DATE + INTERVAL '2 days', '18:00'),
('Valentine Special', 'Romantic setup with complimentary dessert', '2026-02-14', '19:00');