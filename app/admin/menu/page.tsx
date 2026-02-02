import { revalidatePath } from 'next/cache';
import { supabaseAdmin } from '@/lib/supabase/server';

export const metadata = {
  title: 'Admin Menu - Archies Restro',
  description: 'Manage menu items for Archies Restro.',
};

async function getMenuItems() {
  const { data, error } = await supabaseAdmin
    .from('menu_items')
    .select('*')
    .order('category')
    .order('price');

  if (error) {
    console.error('Admin menu fetch error:', error);
    return [];
  }

  return data || [];
}

async function createMenuItem(formData: FormData) {
  'use server';

  const name = String(formData.get('name') || '').trim();
  const category = String(formData.get('category') || '').trim();
  const description = String(formData.get('description') || '').trim();
  const price = Number(formData.get('price') || 0);
  const imageUrl = String(formData.get('image_url') || '').trim();
  const isVegetarian = formData.get('is_vegetarian') === 'on';
  const hasAlcohol = formData.get('has_alcohol') === 'on';
  const isBudgetFriendly = formData.get('is_budget_friendly') === 'on';
  const tagsRaw = String(formData.get('tags') || '').trim();
  const tags = tagsRaw
    ? tagsRaw.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  if (!name || !category || !price) {
    return;
  }

  const { error } = await supabaseAdmin.from('menu_items').insert({
    name,
    category,
    description: description || null,
    price,
    is_vegetarian: isVegetarian,
    has_alcohol: hasAlcohol,
    is_budget_friendly: isBudgetFriendly,
    image_url: imageUrl || null,
    tags,
    is_active: true,
  });

  if (error) {
    console.error('Admin create menu item error:', error);
  }

  revalidatePath('/menu');
  revalidatePath('/admin/menu');
}

async function toggleMenuItemActive(formData: FormData) {
  'use server';

  const id = String(formData.get('id') || '');
  const isActive = formData.get('is_active') === 'true';

  if (!id) return;

  const { error } = await supabaseAdmin
    .from('menu_items')
    .update({ is_active: !isActive })
    .eq('id', id);

  if (error) {
    console.error('Admin toggle menu item error:', error);
  }

  revalidatePath('/menu');
  revalidatePath('/admin/menu');
}

async function deleteMenuItem(formData: FormData) {
  'use server';

  const id = String(formData.get('id') || '');
  if (!id) return;

  const { error } = await supabaseAdmin.from('menu_items').delete().eq('id', id);

  if (error) {
    console.error('Admin delete menu item error:', error);
  }

  revalidatePath('/menu');
  revalidatePath('/admin/menu');
}

export default async function AdminMenuPage() {
  const items = await getMenuItems();

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Menu Manager</h1>
          <p className="text-gray-400">
            Add new menu items or toggle visibility. All changes sync to the public menu instantly.
          </p>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">Add Menu Item</h2>
          <form action={createMenuItem} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              placeholder="Item name"
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
              required
            />
            <select
              name="category"
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
              required
            >
              <option value="">Select category</option>
              <option value="food">Food</option>
              <option value="drinks">Drinks</option>
              <option value="cocktails">Cocktails</option>
              <option value="combos">Combos</option>
            </select>
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
              required
            />
            <input
              name="image_url"
              placeholder="Image URL (optional)"
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
            />
            <input
              name="tags"
              placeholder="Tags (comma separated)"
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
            />
            <textarea
              name="description"
              placeholder="Description (optional)"
              className="w-full md:col-span-2 px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white"
              rows={3}
            />
            <div className="flex flex-wrap gap-4 md:col-span-2 text-sm text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="is_vegetarian" className="accent-primary" />
                Vegetarian
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="has_alcohol" className="accent-primary" />
                Contains Alcohol
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="is_budget_friendly" className="accent-primary" />
                Budget Friendly
              </label>
            </div>
            <button
              type="submit"
              className="md:col-span-2 bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              Save Menu Item
            </button>
          </form>
        </div>

        <div className="bg-dark-card border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">Existing Items</h2>
          {items.length === 0 ? (
            <p className="text-gray-400">No menu items yet.</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-gray-800 rounded-lg p-4"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.name} <span className="text-sm text-gray-400">({item.category})</span>
                    </h3>
                    <p className="text-gray-400 text-sm">₹{item.price}</p>
                    <p className="text-xs text-gray-500">Status: {item.is_active ? 'Active' : 'Hidden'}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <form action={toggleMenuItemActive}>
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="is_active" value={String(item.is_active)} />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg border border-gray-700 text-sm hover:border-primary transition"
                      >
                        {item.is_active ? 'Hide' : 'Show'}
                      </button>
                    </form>
                    <form action={deleteMenuItem}>
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg border border-red-500/60 text-red-400 text-sm hover:bg-red-500/10 transition"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
