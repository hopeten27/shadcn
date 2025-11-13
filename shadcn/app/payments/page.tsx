import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    { id: "728ed52f", amount: 100, status: "pending", email: "m@example.com" },
    { id: "1a2b3c4d", amount: 250, status: "success", email: "alice@example.com" },
    { id: "2b3c4d5e", amount: 75, status: "failed", email: "bob@example.com" },
    { id: "3c4d5e6f", amount: 400, status: "success", email: "carol@example.com" },
    { id: "4d5e6f70", amount: 20, status: "pending", email: "dan@example.com" },
    { id: "5e6f7081", amount: 500, status: "processing", email: "eve@example.com" },
    { id: "6f708192", amount: 150, status: "pending", email: "frank@example.com" },
    { id: "708192a3", amount: 60, status: "failed", email: "grace@example.com" },
    { id: "8192a3b4", amount: 320, status: "processing", email: "heidi@example.com" },
    { id: "92a3b4c5", amount: 45, status: "pending", email: "ivan@example.com" },
    { id: "a3b4c5d6", amount: 220, status: "success", email: "judy@example.com" },
    { id: "b4c5d6e7", amount: 85, status: "failed", email: "karen@example.com" },
    { id: "c5d6e7f8", amount: 130, status: "success", email: "leo@example.com" },
    { id: "d6e7f809", amount: 275, status: "pending", email: "mia@example.com" },
    { id: "e7f8091a", amount: 190, status: "success", email: "nick@example.com" },
    { id: "f8091a2b", amount: 55, status: "failed", email: "olivia@example.com" },
    { id: "091a2b3c", amount: 305, status: "success", email: "paul@example.com" },
    { id: "1b2c3d4e", amount: 40, status: "pending", email: "quinn@example.com" },
    { id: "2c3d4e5f", amount: 260, status: "success", email: "rachel@example.com" },
    { id: "3d4e5f60", amount: 95, status: "failed", email: "sam@example.com" },
    { id: "4e5f6071", amount: 180, status: "success", email: "tina@example.com" },
    { id: "5f607182", amount: 135, status: "pending", email: "uma@example.com" },
  ]
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}