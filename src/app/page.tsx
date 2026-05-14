import Image from "next/image";

import {
  Table,
  TableHeader,
  TableRow,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
} from "@/components/ui/table"

export default function Home() {
  return (
    <>
      <div className="container mx-auto">
        <h1>동숲</h1>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>test</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>1</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </>
  );
}
