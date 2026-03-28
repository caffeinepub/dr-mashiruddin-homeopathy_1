import type { Appointment } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useActor } from "@/hooks/useActor";
import { useNavigate } from "@tanstack/react-router";
import { CalendarDays, Loader2, LogOut, Stethoscope } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

function StatusBadge({ status }: { status: string }) {
  if (status === "Approved")
    return (
      <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">
        Approved
      </Badge>
    );
  if (status === "Rejected")
    return (
      <Badge className="bg-red-100 text-red-700 border-red-200 hover:bg-red-100">
        Rejected
      </Badge>
    );
  return (
    <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">
      Pending
    </Badge>
  );
}

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<bigint | null>(null);
  const [error, setError] = useState("");

  const { actor } = useActor();
  const navigate = useNavigate();

  const token = localStorage.getItem("adminToken") ?? "";

  useEffect(() => {
    if (!token) {
      navigate({ to: "/admin/login" });
    }
  }, [token, navigate]);

  const fetchAppointments = useCallback(async () => {
    if (!actor || !token) return;
    setLoading(true);
    try {
      const data = await actor.getAllAppointments(token);
      setAppointments(
        [...data].sort((a, b) => Number(b.createdAt - a.createdAt)),
      );
    } catch {
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }, [actor, token]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleStatus = async (id: bigint, status: string) => {
    if (!actor) return;
    setActionLoading(id);
    try {
      const updated = await actor.updateAppointmentStatus(token, id, status);
      setAppointments((prev) => prev.map((a) => (a.id === id ? updated : a)));
    } catch {
      setError("Failed to update appointment.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = async () => {
    if (actor) {
      try {
        await actor.adminLogout(token);
      } catch {
        // ignore
      }
    }
    localStorage.removeItem("adminToken");
    navigate({ to: "/admin/login" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-med-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-soft sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-serif font-bold text-foreground text-sm leading-tight">
                Dr. Mashiruddin
              </p>
              <p className="text-xs text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-2 rounded-full"
            data-ocid="admin.dashboard.button"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Title */}
        <div className="flex items-center gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-foreground flex items-center gap-3">
              Appointment Dashboard
              {!loading && (
                <span className="text-sm font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                  {appointments.length} total
                </span>
              )}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage and respond to patient appointment requests
            </p>
          </div>
        </div>

        {error && (
          <div
            className="mb-6 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100"
            data-ocid="admin.dashboard.error_state"
          >
            {error}
          </div>
        )}

        {/* Table card */}
        <div className="bg-white rounded-3xl shadow-card border border-border overflow-hidden">
          {loading ? (
            <div
              className="flex items-center justify-center py-24 text-muted-foreground"
              data-ocid="admin.dashboard.loading_state"
            >
              <Loader2 className="w-6 h-6 animate-spin mr-3 text-primary" />
              Loading appointments...
            </div>
          ) : appointments.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-24 text-muted-foreground"
              data-ocid="admin.dashboard.empty_state"
            >
              <CalendarDays className="w-12 h-12 mb-4 text-border" />
              <p className="font-semibold text-foreground">
                No appointments yet
              </p>
              <p className="text-sm mt-1">
                Patient bookings will appear here once submitted.
              </p>
            </div>
          ) : (
            <Table data-ocid="admin.dashboard.table">
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="font-semibold">Name</TableHead>
                  <TableHead className="font-semibold">Phone</TableHead>
                  <TableHead className="font-semibold">Clinic</TableHead>
                  <TableHead className="font-semibold">Date</TableHead>
                  <TableHead className="font-semibold">Time</TableHead>
                  <TableHead className="font-semibold">Message</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appt, idx) => (
                  <TableRow
                    key={String(appt.id)}
                    className="hover:bg-muted/10 transition-colors"
                    data-ocid={`admin.dashboard.row.${idx + 1}`}
                  >
                    <TableCell className="font-medium">{appt.name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {appt.phone}
                    </TableCell>
                    <TableCell>
                      <span className="capitalize px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                        {appt.clinic}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {appt.date}
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {appt.time}
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-[180px] truncate text-xs">
                      {appt.message || (
                        <span className="italic opacity-50">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={appt.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          size="sm"
                          disabled={
                            appt.status !== "Pending" ||
                            actionLoading === appt.id
                          }
                          onClick={() => handleStatus(appt.id, "Approved")}
                          className="rounded-full bg-green-600 hover:bg-green-700 text-white text-xs h-7 px-3 disabled:opacity-40"
                          data-ocid={`admin.dashboard.button.${idx + 1}`}
                        >
                          {actionLoading === appt.id ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            "Approve"
                          )}
                        </Button>
                        <Button
                          size="sm"
                          disabled={
                            appt.status !== "Pending" ||
                            actionLoading === appt.id
                          }
                          onClick={() => handleStatus(appt.id, "Rejected")}
                          className="rounded-full bg-red-500 hover:bg-red-600 text-white text-xs h-7 px-3 disabled:opacity-40"
                          data-ocid={`admin.dashboard.button.${idx + 1}`}
                        >
                          {actionLoading === appt.id ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            "Reject"
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </main>
    </div>
  );
}
