import com from '@xso/com';

import HowTheyWork from './HowTheyWork';
import DefaultContainer from './DefaultContainer';
import ResponsiveContainers from './ResponsiveContainers';
import FluidContainers from './FluidContainers';
import Css from './Css';

function ContainersPage() {
    this.view(() => [
        { h1: { _: 'Containers' } },
        { p: { _: 'Use the Container component to hold, pad, and align page content. Choose a fixed responsive width with the default props, a responsive breakpoint with span, or full width with fluid.' } },
        { [HowTheyWork]: {} },
        { [DefaultContainer]: {} },
        { [ResponsiveContainers]: {} },
        { [FluidContainers]: {} },
        { [Css]: {} },
    ]);
}

export default com(ContainersPage);
