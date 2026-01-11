'use client';

import React from 'react';
import {
    Paper,
    Typography,
    Box,
    CircularProgress,
    Divider,
    Chip,
    LinearProgress
} from '@mui/material';
import { Brain, HelpCircle, CheckCircle2 } from 'lucide-react';

interface AiReasoningPanelProps {
    reasoning?: string;
    confidence?: { overall: number };
    loading: boolean;
}

export default function AiReasoningPanel({ reasoning, confidence, loading }: AiReasoningPanelProps) {
    if (loading) {
        return (
            <Paper sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Box sx={{ textAlign: 'center' }}>
                    <CircularProgress size={40} sx={{ mb: 2 }} />
                    <Typography color="text.secondary">AI is analyzing design...</Typography>
                </Box>
            </Paper>
        );
    }

    if (!reasoning && !confidence) {
        return (
            <Paper sx={{ p: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f8f9fa' }}>
                <Box sx={{ textAlign: 'center', opacity: 0.6 }}>
                    <Brain size={48} style={{ marginBottom: 16 }} />
                    <Typography>Enter design parameters to see AI reasoning</Typography>
                </Box>
            </Paper>
        );
    }

    const confidenceScore = (confidence?.overall || 0) * 100;
    const confidenceColor = confidenceScore > 80 ? 'success' : confidenceScore > 50 ? 'warning' : 'error';

    return (
        <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Brain className="text-blue-600" size={24} />
                <Typography variant="h6">AI Analysis</Typography>
            </Box>

            <Divider />

            <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                    Confidence Score
                    <Typography component="span" variant="body2" fontWeight="bold">
                        {confidenceScore.toFixed(0)}%
                    </Typography>
                </Typography>
                <LinearProgress
                    variant="determinate"
                    value={confidenceScore}
                    color={confidenceColor}
                    sx={{ height: 8, borderRadius: 4 }}
                />
            </Box>

            <Box sx={{ mt: 2, flexGrow: 1, overflowY: 'auto' }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Reasoning</Typography>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', color: 'text.secondary', lineHeight: 1.6 }}>
                    {reasoning || "No reasoning provided."}
                </Typography>
            </Box>
        </Paper>
    );
}
