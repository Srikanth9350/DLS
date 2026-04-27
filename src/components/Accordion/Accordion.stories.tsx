import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: { layout: 'padded' },
  argTypes: {
    shouldAllowMultipleExpanded: { control: 'boolean' },
    headingLevel: {
      control: { type: 'inline-radio' },
      options: [1, 2, 3, 4, 5, 6],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

const cardItems = (
  <>
    <Accordion.Item id="shipping" header="Shipping and delivery">
      Standard delivery takes 3-5 business days after an order has been processed.
    </Accordion.Item>
    <Accordion.Item id="returns" header="Returns and refunds">
      Most items can be returned within 30 days when they are unused and in their original
      packaging.
    </Accordion.Item>
    <Accordion.Item id="warranty" header="Product warranty">
      Covered products include a one-year limited warranty for manufacturing defects.
    </Accordion.Item>
  </>
);

export const Default: Story = {
  args: { shouldAllowMultipleExpanded: true },
  render: (args) => <Accordion {...args}>{cardItems}</Accordion>,
};

export const SinglePanelOnly: Story = {
  args: { shouldAllowMultipleExpanded: false },
  render: (args) => <Accordion {...args}>{cardItems}</Accordion>,
};

export const WithDefaultExpanded: Story = {
  args: { defaultExpandedItems: ['returns'] },
  render: (args) => <Accordion {...args}>{cardItems}</Accordion>,
};

export const WithDisabledItem: Story = {
  render: () => (
    <Accordion>
      <Accordion.Item id="a" header="Changing an order">
        Orders can be edited before fulfillment starts.
      </Accordion.Item>
      <Accordion.Item id="b" header="Warehouse pickup" disabled>
        Warehouse pickup is temporarily unavailable in this preview build.
      </Accordion.Item>
      <Accordion.Item id="c" header="Delivery notifications">
        Manage email and SMS delivery updates.
      </Accordion.Item>
    </Accordion>
  ),
};

export const WithInlineStyleOverrides: Story = {
  render: () => (
    <Accordion style={{ maxWidth: 720 }}>
      <Accordion.Item
        id="priority"
        header="Priority shipping"
        style={{ borderInlineStart: '4px solid #006FCF' }}
      >
        Faster delivery options for time-sensitive orders.
      </Accordion.Item>
      <Accordion.Item
        id="support"
        header="Support escalation"
        style={{ borderInlineStart: '4px solid #2557D6' }}
      >
        Route complex cases to a specialist queue.
      </Accordion.Item>
    </Accordion>
  ),
};
