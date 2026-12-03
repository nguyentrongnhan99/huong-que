export type DemoEvent = 'view_product' | 'select_sample' | 'trial_add_to_cart' | 'recommendation_view' | 'studio_start' | 'layer_edit' | 'wax_color_select' | 'draft_save' | 'draft_resume' | 'studio_complete' | 'cart_add' | 'checkout_demo_complete' | 'trial_upgrade_click';

export function demoEvent(name: DemoEvent) {
  try {
    const key = 'mien-huong-demo-events';
    const entries = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([...entries.slice(-199), { name, at: Date.now() }]));
  } catch {
    // The shopping flow works with analytics storage disabled.
  }
}
