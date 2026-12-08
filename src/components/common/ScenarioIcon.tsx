import React from 'react';
import {
  IconActivityHeartbeat,
  IconAlertOctagon,
  IconAlertTriangle,
  IconBandage,
  IconBolt,
  IconBrain,
  IconBuilding,
  IconCarCrash,
  IconCloudRain,
  IconCloudStorm,
  IconFlame,
  IconHeartbeat,
  IconHomeShield,
  IconLungs,
  IconMountain,
  IconPlane,
  IconRadioactive,
  IconRipple,
  IconSailboat,
  IconSnowflake,
  IconSunHigh,
  IconTrain,
  IconTrees,
  IconUsersGroup,
  IconVirus,
  IconWind,
} from '@tabler/icons-react';

export function ScenarioIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case 'flood':
    case 'dam':
      return <IconCloudRain className={className} stroke={1.75} />;
    case 'cyclone':
    case 'wind':
      return <IconWind className={className} stroke={1.75} />;
    case 'earthquake':
    case 'collapse':
      return <IconBuilding className={className} stroke={1.75} />;
    case 'landslide':
    case 'avalanche':
      return <IconMountain className={className} stroke={1.75} />;
    case 'heatwave':
    case 'drought':
      return <IconSunHigh className={className} stroke={1.75} />;
    case 'lightning':
      return <IconCloudStorm className={className} stroke={1.75} />;
    case 'cloudburst':
    case 'coastal':
    case 'tsunami':
    case 'drowning':
      return <IconRipple className={className} stroke={1.75} />;
    case 'coldwave':
      return <IconSnowflake className={className} stroke={1.75} />;
    case 'fire':
    case 'villagefire':
    case 'burns':
      return <IconFlame className={className} stroke={1.75} />;
    case 'forestfire':
      return <IconTrees className={className} stroke={1.75} />;
    case 'electric':
    case 'shock':
      return <IconBolt className={className} stroke={1.75} />;
    case 'gas':
    case 'chemical':
    case 'oil':
    case 'poison':
      return <IconAlertTriangle className={className} stroke={1.75} />;
    case 'radiation':
      return <IconRadioactive className={className} stroke={1.75} />;
    case 'mine':
      return <IconAlertOctagon className={className} stroke={1.75} />;
    case 'road':
      return <IconCarCrash className={className} stroke={1.75} />;
    case 'rail':
      return <IconTrain className={className} stroke={1.75} />;
    case 'aircraft':
      return <IconPlane className={className} stroke={1.75} />;
    case 'boat':
      return <IconSailboat className={className} stroke={1.75} />;
    case 'crowd':
    case 'festival':
      return <IconUsersGroup className={className} stroke={1.75} />;
    case 'epidemic':
    case 'food':
    case 'animaldisease':
    case 'pest':
      return <IconVirus className={className} stroke={1.75} />;
    case 'heart':
      return <IconHeartbeat className={className} stroke={1.75} />;
    case 'stroke':
    case 'seizure':
      return <IconBrain className={className} stroke={1.75} />;
    case 'choking':
      return <IconLungs className={className} stroke={1.75} />;
    case 'bleeding':
    case 'snake':
    case 'animalbite':
      return <IconBandage className={className} stroke={1.75} />;
    case 'explosion':
      return <IconActivityHeartbeat className={className} stroke={1.75} />;
    default:
      return <IconHomeShield className={className} stroke={1.75} />;
  }
}
