import PropTypes from 'prop-types';
import { lazy, Suspense } from 'react';

const DAppProviderInner = lazy(() => import('./DAppProviderInner'));

DAppProviderGate.propTypes = {
  children: PropTypes.node,
};

export default function DAppProviderGate({ children }) {
  return (
    <Suspense fallback={null}>
      <DAppProviderInner>{children}</DAppProviderInner>
    </Suspense>
  );
}
