'use client';

import React, { useState } from 'react';
import {
    Paper,
    Typography,
    Box,
    TextField,
    Button,
    Tabs,
    Tab,
    Grid,
    Divider,
    alpha
} from '@mui/material';
import { Search, FileText, Layout } from 'lucide-react';

interface InputPanelProps {
    onValidate: (data: any) => void;
    loading: boolean;
}

export default function InputPanel({ onValidate, loading }: InputPanelProps) {
    const [tab, setTab] = useState(0);
    const [formData, setFormData] = useState({
        standard: 'IEC 60502-1',
        voltage: '0.6/1 kV',
        conductor_material: 'Cu',
        conductor_class: 'Class 2',
        csa: 10,
        insulation_material: 'PVC',
        insulation_thickness: 1.0,
    });
    const [freeText, setFreeText] = useState('');
    const [recordId, setRecordId] = useState('');

    const handleFormChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = () => {
        if (tab === 0) onValidate({ json: formData });
        else if (tab === 1) onValidate({ text: freeText });
        else if (tab === 2) onValidate({ id: recordId });
    };

    return (
        <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography variant="h6" sx={{ color: '#000' }}>Design Input</Typography>
            </Box>

            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
                <Tab label="Structured" />
                <Tab label="Free Text" />
            </Tabs>

            <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
                {tab === 0 && (
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField fullWidth label="Standard" name="standard" value={formData.standard} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="Voltage" name="voltage" value={formData.voltage} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="Material" name="conductor_material" value={formData.conductor_material} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="Class" name="conductor_class" value={formData.conductor_class} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="CSA (mm²)" type="number" name="csa" value={formData.csa} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="Insulation" name="insulation_material" value={formData.insulation_material} onChange={handleFormChange} size="small" />
                        </Grid>
                        <Grid size={6}>
                            <TextField fullWidth label="Thickness (mm)" type="number" name="insulation_thickness" value={formData.insulation_thickness} onChange={handleFormChange} size="small" />
                        </Grid>
                    </Grid>
                )}

                {tab === 1 && (
                    <TextField
                        fullWidth
                        multiline
                        rows={8}
                        label="Enter design specifications..."
                        value={freeText}
                        onChange={(e) => setFreeText(e.target.value)}
                        placeholder="e.g., IEC 60502-1 cable, 10 sqmm Cu Class 2, PVC insulation 1.0 mm, LV 0.6/1 kV"
                    />
                )}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Button
                variant="outlined"
                fullWidth
                size="large"
                disabled={loading}
                onClick={handleSubmit}
                sx={{
                    py: 1.5,
                    color: '#000',
                    borderColor: '#000',
                    '&:hover': {
                        bgcolor: '#f5f5f5',
                        borderColor: '#000'
                    }
                }}
            >
                {loading ? 'Validating...' : 'Validate Design'}
            </Button>
        </Paper>
    );
}
