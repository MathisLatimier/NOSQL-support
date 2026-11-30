import { GlideClient } from "@valkey/valkey-glide";

let onMessage: () => void;
const received = new Promise<void>((resolve) => (onMessage = resolve));

// 1. et 3. subscriber qui affiche chaque message recu
const subscriber = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback: (message) => {
      console.log(message.channel);
      console.log(message.message);
      onMessage();
    },
    context: null,
  },
});

// 2. abonnement au canal notifications
await subscriber.subscribe(new Set(["notifications"]), 5000);

// 4. publisher
const publisher = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

// 5. publication du message hello
await publisher.publish("hello", "notifications");

await received;

publisher.close();
subscriber.close();
