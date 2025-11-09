import type { NextApiRequest, NextApiResponse } from 'next';
import { getOrderStatus, getInventoryItem, getAllInventory } from '@/lib/googleSheets';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { type, query } = req.query;

    if (type === 'order' && query) {
      const order = await getOrderStatus(query as string);
      return res.status(200).json({ success: true, data: order });
    }

    if (type === 'inventory' && query) {
      const item = await getInventoryItem(query as string);
      return res.status(200).json({ success: true, data: item });
    }

    if (type === 'all-inventory') {
      const items = await getAllInventory();
      return res.status(200).json({ success: true, data: items });
    }

    return res.status(400).json({
      error: 'Invalid parameters',
      usage: {
        order: '/api/test-sheets?type=order&query=ORD123',
        inventory: '/api/test-sheets?type=inventory&query=laptop',
        allInventory: '/api/test-sheets?type=all-inventory'
      }
    });

  } catch (error: any) {
    console.error('Error in test endpoint:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error'
    });
  }
}
