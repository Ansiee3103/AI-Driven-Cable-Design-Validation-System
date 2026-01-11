'use client';

import React from 'react';
import {
    Paper,
    Typography,
    Box,
    Chip,
    alpha,
    useTheme
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { CheckCircle, AlertTriangle, XCircle, BarChart2 } from 'lucide-react';

interface ValidationResult {
    field: string;
    status: 'PASS' | 'WARN' | 'FAIL';
    expected: string;
    comment: string;
}

interface ResultsTableProps {
    results: ValidationResult[];
    loading: boolean;
}

export default function ResultsTable({ results, loading }: ResultsTableProps) {
    const theme = useTheme();

    const columns: GridColDef[] = [
        {
            field: 'field',
            headerName: 'Attribute',
            flex: 1,
            renderCell: (params) => (
                <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                    {params.value.replace('_', ' ')}
                </Typography>
            )
        },
        {
            field: 'provided',
            headerName: 'Provided',
            flex: 1,
            valueGetter: (params: any) => typeof params === 'object' ? JSON.stringify(params) : params
        },
        {
            field: 'expected',
            headerName: 'Expected (IEC)',
            flex: 1,
            valueGetter: (params: any) => typeof params === 'object' ? JSON.stringify(params) : params
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 120,
            renderCell: (params) => {
                const status = params.value as 'PASS' | 'WARN' | 'FAIL';
                const colorMap: Record<string, 'success' | 'warning' | 'error' | 'default'> = {
                    PASS: 'success',
                    WARN: 'warning',
                    FAIL: 'error'
                };

                return (
                    <Chip
                        size="small"
                        variant="filled"
                        label={status}
                        color={colorMap[status] || 'default'}
                        sx={{
                            fontWeight: 700,
                            borderRadius: 1,
                            minWidth: 60
                        }}
                    />
                );
            }
        },
        { field: 'comment', headerName: 'AI Comment', flex: 2 },
    ];

    return (
        <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', gap: 2, boxShadow: 'none', border: '1px solid #eee' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6" sx={{ color: '#000' }}>Validation Results</Typography>
                </Box>
            </Box>

            <Box sx={{ flexGrow: 1, minHeight: 400 }}>
                <DataGrid
                    rows={results
                        .map((r, i) => ({ id: i, ...r }))}
                    columns={columns}
                    loading={loading}
                    hideFooter
                    disableRowSelectionOnClick
                    sx={{
                        border: 'none',
                        '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.05),
                            borderRadius: 0,
                        },
                        '& .MuiDataGrid-cell': {
                            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                        },
                    }}
                />
            </Box>
        </Paper>
    );
}
