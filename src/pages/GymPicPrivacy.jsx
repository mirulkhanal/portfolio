import styled from 'styled-components';
import { profile } from '../data/profile';
import {
  Eyebrow,
  SectionBlock,
  SectionHeader,
  SectionInner,
  SectionIntro,
  SectionTitle,
} from '../components/common/Section';

const PolicySection = styled(SectionBlock)`
  min-height: 70vh;
`;

const Policy = styled.article`
  max-width: 46rem;

  h2 {
    margin: 2rem 0 0.7rem;
    color: ${({ theme }) => theme.text};
    font-size: 1.15rem;
  }

  p,
  li {
    color: ${({ theme }) => theme.textMuted};
    line-height: 1.75;
  }

  ul {
    margin: 0;
    padding-left: 1.2rem;
  }

  a {
    color: ${({ theme }) => theme.primary};
  }
`;

const Updated = styled.p`
  margin: 0 0 1.25rem;
  color: ${({ theme }) => theme.textSubtle};
`;

const GymPicPrivacy = () => (
  <PolicySection aria-labelledby='gympic-privacy-title'>
    <SectionInner>
      <SectionHeader>
        <Eyebrow>GymPic</Eyebrow>
        <SectionTitle as='h1' id='gympic-privacy-title'>Privacy Policy</SectionTitle>
        <SectionIntro>
          This page is the public privacy policy for GymPic. It stays available
          even if the app repository is private.
        </SectionIntro>
      </SectionHeader>

      <Policy>
        <Updated>
          <strong>Last updated:</strong> December 2026
        </Updated>
        <p>
          GymPic has no account and no GymPic server. Your name, profile photo,
          bio, categories, progress photos, reminder schedule, theme, and
          app-lock choice stay on the phone where you added them.
        </p>

        <h2>What stays on your phone</h2>
        <ul>
          <li>Your name, optional profile photo, and optional bio.</li>
          <li>Category names, colors, icons, and which photos belong to them.</li>
          <li>
            Progress photos you pick from your gallery or take with the camera.
            Photo files are encrypted on the phone. The key stays in the
            phone&apos;s secure storage. While you view photos, GymPic keeps a
            temporary decrypted copy in the app cache. That cache is cleared
            when the app locks or leaves the foreground.
          </li>
          <li>Workout reminder days and time.</li>
          <li>Dark mode and the optional fingerprint or face unlock setting.</li>
        </ul>
        <p>
          The app asks for photos or the camera only when you choose or take a
          picture. It asks for notifications only when you turn on workout
          reminders. It asks for fingerprint or face unlock only when you turn
          on the app lock.
        </p>

        <h2>What leaves your phone</h2>
        <p>The app does not upload your profile, categories, photos, or reminders.</p>
        <p>
          The Android app shows ads from Google AdMob, including an app-open ad,
          a banner above the tab bar, a native ad on the Categories list, and an
          interstitial after a photo is saved. AdMob may collect device and
          advertising data under Google&apos;s privacy policy. GymPic does not
          send your progress photos to AdMob.
        </p>
        <p>
          Export builds a password-protected GymPic backup from the data already
          on the phone. Nothing is sent until you pick a destination in the
          share sheet. That destination may keep or share the backup under its
          own rules. Without the password, the backup cannot be decrypted.
        </p>
        <p>
          Android backup is turned off for this app&apos;s data, so a phone
          backup does not copy GymPic&apos;s photos and profile.
        </p>

        <h2>Removing your data</h2>
        <p>
          There is no account to delete. Uninstalling the app, or clearing its
          storage, removes the data on that phone. Export a backup first if you
          want a copy.
        </p>

        <h2>Contact</h2>
        <p>
          Questions:{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </Policy>
    </SectionInner>
  </PolicySection>
);

export default GymPicPrivacy;
