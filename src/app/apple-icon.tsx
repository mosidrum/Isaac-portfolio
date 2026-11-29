import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const AppleIcon = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f4b609',
          color: '#1a1405',
          fontSize: 96,
          fontWeight: 800
        }}
      >
        IA
      </div>
    ),
    size
  );

export default AppleIcon;
