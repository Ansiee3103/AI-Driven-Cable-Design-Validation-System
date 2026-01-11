'use client';

import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    IconButton,
    Tooltip,
    Alert,
    Snackbar,
    alpha
} from '@mui/material';
import { Brain, Settings, HelpCircle } from 'lucide-react';
import axios from 'axios';
import InputPanel from '@/components/InputPanel';
import ResultsTable from '@/components/ResultsTable';
import AiReasoningPanel from '@/components/AiReasoningPanel';
export default function DesignValidatorPage() {
    const [loading, setLoading] = useState(false);
    const [validationData, setValidationData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const handleValidate = async (input: any) => {
        setLoading(true);
        setError(null);
        try {
            console.log('Validating with input:', input);
            const response = await axios.post('http://localhost:3001/design/validate', input);
            console.log('Validation response:', response.data);
            setValidationData(response.data);
        } catch (err: any) {
            console.error('Validation error:', err);
            const errorMsg = err.response?.data?.message || err.message || 'Failed to validate design';
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    return (
        <Box sx={{
            minHeight: '100vh',
            bgcolor: '#ffffff', // Plain white
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 4
        }}>

            <Container maxWidth="xl">
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, lg: 3 }}>
                        <InputPanel onValidate={handleValidate} loading={loading} />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 5 }}>
                        <ResultsTable
                            results={validationData?.validation || []}
                            loading={loading}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <AiReasoningPanel
                            reasoning={validationData?.reasoning}
                            confidence={validationData?.confidence}
                            loading={loading}
                        />
                    </Grid>
                </Grid>
            </Container>

            <Snackbar open={!!error} autoHideDuration={6000} onClose={() => setError(null)}>
                <Alert onClose={() => setError(null)} severity="error" variant="filled" sx={{ width: '100%' }}>
                    {error}
                </Alert>
            </Snackbar>
        </Box>
    );
}
