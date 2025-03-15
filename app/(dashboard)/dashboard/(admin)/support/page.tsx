"use client";

import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Support() {
  const [allSupportData, setAllSupportData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSupportData = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/v1/support");
        const data = await response.json();
        console.log("data", data.support);
        setAllSupportData(data.support);
      } catch (error) {
        console.error("Error fetching support data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSupportData();
  }, []);

  return (
    <Card className="p-4 shadow-lg w-full max-w-4xl mx-auto mt-10">
      <CardContent>
        <h1 className="text-2xl font-bold mb-4">Support Requests</h1>
        {isLoading ? (
          <Skeleton className="h-10 w-full" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allSupportData.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.position}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>{new Date(item.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}