import type { NextApiRequest, NextApiResponse } from 'next';
import twilio from 'twilio';
import { getOrderStatus, getInventoryItem } from '@/lib/googleSheets';
import { parseMessage } from '@/lib/whatsapp';

const MessagingResponse = twilio.twiml.MessagingResponse;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { Body, From } = req.body;
    const twiml = new MessagingResponse();

    if (!Body) {
      twiml.message('Please send a message to interact with the bot.');
      res.setHeader('Content-Type', 'text/xml');
      return res.status(200).send(twiml.toString());
    }

    const { command, value } = parseMessage(Body);
    let responseMessage = '';

    switch (command) {
      case 'order':
        if (!value) {
          responseMessage = 'Please provide an order ID. Example: "order ORD123"';
        } else {
          const order = await getOrderStatus(value);
          if (order) {
            responseMessage = `📦 *Order Status*\n\n` +
              `Order ID: ${order.orderId}\n` +
              `Customer: ${order.customerName}\n` +
              `Status: ${order.status}\n` +
              `Items: ${order.items}\n` +
              `Date: ${order.date}`;
          } else {
            responseMessage = `❌ Order "${value}" not found. Please check the order ID and try again.`;
          }
        }
        break;

      case 'inventory':
        if (!value) {
          responseMessage = 'Please provide an item name. Example: "inventory laptop"';
        } else {
          const item = await getInventoryItem(value);
          if (item) {
            const stockStatus = item.quantity > 10 ? '✅ In Stock' :
                              item.quantity > 0 ? '⚠️ Low Stock' : '❌ Out of Stock';
            responseMessage = `📦 *Inventory Status*\n\n` +
              `Item: ${item.itemName}\n` +
              `SKU: ${item.sku}\n` +
              `Quantity: ${item.quantity}\n` +
              `Price: ${item.price}\n` +
              `Status: ${stockStatus}\n` +
              `Last Updated: ${item.lastUpdated}`;
          } else {
            responseMessage = `❌ Item "${value}" not found in inventory.`;
          }
        }
        break;

      case 'help':
        responseMessage = `🤖 *WhatsApp Bot Help*\n\n` +
          `*Order Status:*\n` +
          `Send: "order [ORDER_ID]"\n` +
          `Example: "order ORD123"\n\n` +
          `*Check Inventory:*\n` +
          `Send: "inventory [ITEM_NAME]"\n` +
          `Example: "inventory laptop"\n\n` +
          `*Get Help:*\n` +
          `Send: "help"`;
        break;

      default:
        responseMessage = `❓ I didn't understand that command.\n\n` +
          `Send "help" to see available commands.`;
    }

    twiml.message(responseMessage);
    res.setHeader('Content-Type', 'text/xml');
    return res.status(200).send(twiml.toString());

  } catch (error) {
    console.error('Error processing WhatsApp message:', error);
    const twiml = new MessagingResponse();
    twiml.message('⚠️ Sorry, an error occurred. Please try again later.');
    res.setHeader('Content-Type', 'text/xml');
    return res.status(200).send(twiml.toString());
  }
}
