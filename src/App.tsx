import React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ClockPanel } from './components/ClockPanel';
import { WorldMap } from './components/WorldMap';
import { HoursFormatSwitch } from './components/HoursFormatSwitch';
import { useWorldClock } from './hooks/useWorldClock';

const App: React.FC = () => {
  const { mainInfo, prevInfo, nextInfo, selectedOffset, changeOffset } = useWorldClock();

  return (
    <ErrorBoundary>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h1" sx={{ fontSize: '1.5rem' }}>WORLD CLOCK</Typography>
          <HoursFormatSwitch />
        </Box>

        <ClockPanel
          mainInfo={mainInfo}
          prevInfo={prevInfo}
          nextInfo={nextInfo}
          selectedOffset={selectedOffset}
          onHourDrag={changeOffset}
        />

        <WorldMap selectedOffset={selectedOffset} onSelectOffset={changeOffset} />
      </Container>
    </ErrorBoundary>
  );
};

export default App;
