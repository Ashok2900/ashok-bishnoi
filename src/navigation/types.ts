 import { Speaker, Event } from "../types";

export type RootTabParamList = {
    Home: undefined;
    Schedule: undefined;
    Speakers: undefined;
    Networking: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Tabs: undefined;
    Register: { eventId: string };
    SpeakerDetails: { speaker: Speaker };
    EventDetail: { event: Event };
    QRCodeScreen: { registrationId: string };
    Calendar: { selectedDate?: string };
};