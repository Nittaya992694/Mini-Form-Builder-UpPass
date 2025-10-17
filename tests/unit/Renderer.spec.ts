import { mount } from '@vue/test-utils';
import Renderer from '@/components/form/Renderer.vue';
import sample from '@/schemas/sample-form.json';

describe('FormRenderer', () => {
  it('renders inputs for each field type and validates required', async () => {
    const wrapper = mount(Renderer, {
      props: {
        schema: sample
      }
    });

    // Should render the firstName input
    expect(wrapper.html()).toContain('First name');

    // Try submit without required fields
    await wrapper.find('form').trigger('submit.prevent');
    // Expect an error message for firstName (required)
    expect(wrapper.html()).toContain('This field is required');
  });

  it('emits submit with payload when valid', async () => {
    const wrapper = mount(Renderer, {
      props: {
        schema: sample
      }
    });

    // Fill fields
    const first = wrapper.find('input[type="text"]');
    await first.setValue('Alice');

    const num = wrapper.find('input[type="number"]');
    await num.setValue('30');

    const select = wrapper.find('select');
    await select.setValue('female');

    await wrapper.find('form').trigger('submit.prevent');

    // Should emit submit
    const emits = wrapper.emitted('submit');
    expect(Array.isArray(emits)).toBe(true);
    const payload = emits?.[0]?.[0];
    expect(payload.firstName).toBe('Alice');
    expect(Number(payload.age)).toBe(30);
    expect(payload.gender).toBe('female');
  });
});
