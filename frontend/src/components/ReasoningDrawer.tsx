'use client';

import React from 'react';
import {
    Drawer,
    Box,
    Typography,
    IconButton,
    Divider,
    LinearProgress,
    Paper,
    Stack
} from '@mui/material';
import { X, Brain, Target } from 'lucide-react';

interface ReasoningDrawerProps {
    open: boolean;
    onClose: () => void;
    reasoning: string;
    confidence: number;
}

export default function ReasoningDrawer({ open, onClose, reasoning, confidence }: ReasoningDrawerProps) {
    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: { width: { xs: '100%', sm: 400 }, p: 0, background: '#0f172a' }
            }}
        >
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Brain color="#6366f1" />
                    <Typography variant="h6" color="white">AI Reasoning</Typography>
                </Box>
                <IconButton onClick={onClose} sx={{ color: 'slate.400' }}>
                    <X size={20} />
                </IconButton>
            </Box>

            <Divider />

            <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <section>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Target size={18} color="#ec4899" />
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'slate.300', textTransform: 'uppercase', letterSpacing: 1 }}>
                            Confidence Score
                        </Typography>
                    </Box>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: 'white' }}>
                                {(confidence * 100).toFixed(0)}%
                            </Typography>
                            <Typography variant="body2" color="slate.400">
                                Overall Accuracy
                            </Typography>
                        </Box>
                        <LinearProgress
                            variant="determinate"
                            value={confidence * 100}
                            sx={{
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                '& .MuiLinearProgress-bar': {
                                    background: 'linear-gradient(90deg, #6366f1, #ec4899)',
                                }
                            }}
                        />
                    </Paper>
                </section>

                <section>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Brain size={18} color="#10b981" />
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'slate.300', textTransform: 'uppercase', letterSpacing: 1 }}>
                            Analysis Rationale
                        </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ lineHeight: 1.8, color: 'slate.300', whiteSpace: 'pre-wrap' }}>
                        {reasoning || "No reasoning available. Performance validation to see AI thoughts."}
                    </Typography>
                </section>
            </Box>
        </Drawer>
    );
}
