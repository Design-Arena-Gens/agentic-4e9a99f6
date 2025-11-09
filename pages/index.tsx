import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [testResult, setTestResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testConnection = async (type: string, query?: string) => {
    setLoading(true);
    setTestResult('Testing...');

    try {
      const url = query
        ? `/api/test-sheets?type=${type}&query=${encodeURIComponent(query)}`
        : `/api/test-sheets?type=${type}`;

      const response = await fetch(url);
      const data = await response.json();
      setTestResult(JSON.stringify(data, null, 2));
    } catch (error: any) {
      setTestResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>WhatsApp Chatbot - Order & Inventory System</title>
        <meta name="description" content="WhatsApp chatbot for order and inventory management" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main style={styles.main}>
        <div style={styles.container}>
          <h1 style={styles.title}>📱 WhatsApp Order & Inventory Bot</h1>

          <div style={styles.card}>
            <h2 style={styles.subtitle}>🚀 Setup Instructions</h2>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>1. Google Sheets Setup</h3>
              <ul style={styles.list}>
                <li>Create a Google Sheet with two tabs: <strong>Orders</strong> and <strong>Inventory</strong></li>
                <li><strong>Orders</strong> tab columns: Order ID | Customer Name | Status | Items | Date | Phone</li>
                <li><strong>Inventory</strong> tab columns: Item Name | SKU | Quantity | Price | Last Updated</li>
                <li>Create a Google Cloud Service Account and download credentials</li>
                <li>Share your Google Sheet with the service account email</li>
              </ul>
            </div>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>2. Twilio WhatsApp Setup</h3>
              <ul style={styles.list}>
                <li>Sign up for Twilio at <a href="https://www.twilio.com" target="_blank" rel="noopener noreferrer" style={styles.link}>twilio.com</a></li>
                <li>Enable WhatsApp Sandbox or get approved WhatsApp number</li>
                <li>Set webhook URL to: <code style={styles.code}>https://agentic-4e9a99f6.vercel.app/api/webhook/whatsapp</code></li>
                <li>Get your Account SID and Auth Token from Twilio Console</li>
              </ul>
            </div>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>3. Environment Variables</h3>
              <p style={styles.text}>Set these in your Vercel project settings:</p>
              <pre style={styles.codeBlock}>
{`TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
GOOGLE_SHEETS_PRIVATE_KEY=your_private_key
GOOGLE_SHEETS_CLIENT_EMAIL=your_client_email
GOOGLE_SPREADSHEET_ID=your_spreadsheet_id`}
              </pre>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.subtitle}>💬 How to Use the Bot</h2>

            <div style={styles.commandBox}>
              <h4 style={styles.commandTitle}>Check Order Status</h4>
              <p style={styles.commandExample}>Send: <code style={styles.code}>order ORD123</code></p>
            </div>

            <div style={styles.commandBox}>
              <h4 style={styles.commandTitle}>Check Inventory</h4>
              <p style={styles.commandExample}>Send: <code style={styles.code}>inventory laptop</code></p>
            </div>

            <div style={styles.commandBox}>
              <h4 style={styles.commandTitle}>Get Help</h4>
              <p style={styles.commandExample}>Send: <code style={styles.code}>help</code></p>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.subtitle}>🧪 Test API Connection</h2>
            <div style={styles.buttonGroup}>
              <button
                onClick={() => testConnection('order', 'ORD123')}
                disabled={loading}
                style={styles.button}
              >
                Test Order Lookup
              </button>
              <button
                onClick={() => testConnection('inventory', 'laptop')}
                disabled={loading}
                style={styles.button}
              >
                Test Inventory Lookup
              </button>
              <button
                onClick={() => testConnection('all-inventory')}
                disabled={loading}
                style={styles.button}
              >
                Test Get All Inventory
              </button>
            </div>
            {testResult && (
              <pre style={styles.resultBox}>{testResult}</pre>
            )}
          </div>

          <div style={styles.footer}>
            <p style={styles.footerText}>
              Webhook URL: <code style={styles.code}>https://agentic-4e9a99f6.vercel.app/api/webhook/whatsapp</code>
            </p>
            <p style={styles.footerText}>
              Configure this URL in your Twilio WhatsApp Sandbox settings
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
    backgroundColor: '#f5f5f5',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    marginBottom: '2rem',
    color: '#25D366',
  },
  subtitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  section: {
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#555',
  },
  list: {
    lineHeight: '1.8',
    paddingLeft: '1.5rem',
    color: '#666',
  },
  text: {
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '0.5rem',
  },
  code: {
    backgroundColor: '#f0f0f0',
    padding: '0.2rem 0.4rem',
    borderRadius: '4px',
    fontFamily: 'monospace',
    fontSize: '0.9em',
  },
  codeBlock: {
    backgroundColor: '#1e1e1e',
    color: '#d4d4d4',
    padding: '1rem',
    borderRadius: '8px',
    overflow: 'auto',
    fontSize: '0.9rem',
    lineHeight: '1.5',
  },
  commandBox: {
    backgroundColor: '#f9f9f9',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    borderLeft: '4px solid #25D366',
  },
  commandTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#333',
  },
  commandExample: {
    color: '#666',
    margin: 0,
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap' as const,
    marginBottom: '1rem',
  },
  button: {
    backgroundColor: '#25D366',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  resultBox: {
    backgroundColor: '#1e1e1e',
    color: '#d4d4d4',
    padding: '1rem',
    borderRadius: '8px',
    overflow: 'auto',
    fontSize: '0.85rem',
    maxHeight: '300px',
  },
  footer: {
    textAlign: 'center' as const,
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  footerText: {
    color: '#666',
    margin: '0.5rem 0',
  },
  link: {
    color: '#25D366',
    textDecoration: 'none',
  },
};
