import React, { useEffect, useState } from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getApiErrorMessage } from '@/services/api/auth-api';
import { userApi, type ManagedUser } from '@/services/api/user-api';
import { motion } from 'framer-motion';

export const Users = () => {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadUsers = async () => {
      try {
        const result = await userApi.getUsers();
        if (active) setUsers(result);
      } catch (requestError) {
        if (active) setError(getApiErrorMessage(requestError, 'Unable to load users.'));
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadUsers();
    return () => {
      active = false;
    };
  }, []);

  return (
    <MainCard className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">Users Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage roles, permissions, and team member accounts.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground" role="status">
          Loading users...
        </p>
      )}
      {error && (
        <p className="rounded-xl bg-destructive/15 p-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="glass-card overflow-hidden border-border/70 shadow-sm">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="font-bold">User</TableHead>
                  <TableHead className="font-bold">Email</TableHead>
                  <TableHead className="font-bold">Role</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="transition-colors hover:bg-muted/40">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                            {user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-semibold">{user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-medium">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.status === 'Active' ? (
                        <Badge variant="success">Active</Badge>
                      ) : (
                        <Badge variant="outline">{user.status}</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {users.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </motion.div>
      )}
    </MainCard>
  );
};

export default Users;
