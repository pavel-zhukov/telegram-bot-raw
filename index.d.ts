import { File as InputFile } from 'node:buffer';
export { InputFile };

declare type Currency = 'AED' | 'AFN' | 'ALL' | 'AMD' | 'ARS' | 'AUD' | 'AZN' | 'BAM' | 'BDT' | 'BGN' | 'BHD' | 'BND' | 'BOB' | 'BRL' | 'BYN' | 'CAD' | 'CHF' | 'CLP' | 'CNY' | 'COP' | 'CRC' | 'CZK' | 'DKK' | 'DOP' | 'DZD' | 'EGP' | 'ETB' | 'EUR' | 'GBP' | 'GEL' | 'GHS' | 'GTQ' | 'HKD' | 'HNL' | 'HRK' | 'HUF' | 'IDR' | 'ILS' | 'INR' | 'IQD' | 'IRR' | 'ISK' | 'JMD' | 'JOD' | 'JPY' | 'KES' | 'KGS' | 'KRW' | 'KZT' | 'LBP' | 'LKR' | 'MAD' | 'MDL' | 'MMK' | 'MNT' | 'MOP' | 'MUR' | 'MVR' | 'MXN' | 'MYR' | 'MZN' | 'NGN' | 'NIO' | 'NOK' | 'NPR' | 'NZD' | 'PAB' | 'PEN' | 'PHP' | 'PKR' | 'PLN' | 'PYG' | 'QAR' | 'RON' | 'RSD' | 'RUB' | 'SAR' | 'SEK' | 'SGD' | 'SYP' | 'THB' | 'TJS' | 'TRY' | 'TTD' | 'TWD' | 'TZS' | 'UAH' | 'UGX' | 'USD' | 'UYU' | 'UZS' | 'VND' | 'YER' | 'ZAR';
declare type ParseMode = 'HTML' | 'Markdown' | 'MarkdownV2';
declare type ReplyMarkup = ForceReply | InlineKeyboardMarkup | ReplyKeyboardMarkup | ReplyKeyboardRemove;
declare type RichTextType = RichTextAnchor | RichTextAnchorLink | RichTextBankCardNumber | RichTextBold | RichTextBotCommand | RichTextButton | RichTextCashtag | RichTextCode | RichTextCustomEmoji | RichTextDateTime | RichTextEmailAddress | RichTextHashtag | RichTextItalic | RichTextMarked | RichTextMathematicalExpression | RichTextMention | RichTextPhoneNumber | RichTextReference | RichTextReferenceLink | RichTextSpoiler | RichTextStrikethrough | RichTextSubscript | RichTextSuperscript | RichTextTextMention | RichTextUnderline | RichTextUrl | string;

export type BackgroundFill = BackgroundFillFreeformGradient | BackgroundFillGradient | BackgroundFillSolid;
export type BackgroundType = BackgroundTypeChatTheme | BackgroundTypeFill | BackgroundTypePattern | BackgroundTypeWallpaper;
export type BotCommandScope = BotCommandScopeAllChatAdministrators | BotCommandScopeAllGroupChats | BotCommandScopeAllPrivateChats | BotCommandScopeChat | BotCommandScopeChatAdministrators | BotCommandScopeChatMember | BotCommandScopeDefault;
export type ChatBoostSource = ChatBoostSourceGiftCode | ChatBoostSourceGiveaway | ChatBoostSourcePremium;
export type ChatMember = ChatMemberAdministrator | ChatMemberBanned | ChatMemberLeft | ChatMemberMember | ChatMemberOwner | ChatMemberRestricted;
export type InlineQueryResult = InlineQueryResultArticle | InlineQueryResultAudio | InlineQueryResultCachedAudio | InlineQueryResultCachedDocument | InlineQueryResultCachedGif | InlineQueryResultCachedMpeg4Gif | InlineQueryResultCachedPhoto | InlineQueryResultCachedSticker | InlineQueryResultCachedVideo | InlineQueryResultCachedVoice | InlineQueryResultContact | InlineQueryResultDocument | InlineQueryResultGame | InlineQueryResultGif | InlineQueryResultLocation | InlineQueryResultMpeg4Gif | InlineQueryResultPhoto | InlineQueryResultVenue | InlineQueryResultVideo | InlineQueryResultVoice;
export type InputMedia = InputMediaAnimation | InputMediaAudio | InputMediaDocument | InputMediaLivePhoto | InputMediaPhoto | InputMediaVideo;
export type InputMessageContent = InputContactMessageContent | InputInvoiceMessageContent | InputLocationMessageContent | InputRichMessageContent | InputTextMessageContent | InputVenueMessageContent;
export type InputPaidMedia = InputPaidMediaLivePhoto | InputPaidMediaPhoto | InputPaidMediaVideo;
export type InputPollMedia = InputMediaAnimation | InputMediaAudio | InputMediaDocument | InputMediaLivePhoto | InputMediaLocation | InputMediaPhoto | InputMediaVenue | InputMediaVideo;
export type InputPollOptionMedia = InputMediaAnimation | InputMediaLink | InputMediaLivePhoto | InputMediaLocation | InputMediaPhoto | InputMediaSticker | InputMediaVenue | InputMediaVideo;
export type InputProfilePhoto = InputProfilePhotoAnimated | InputProfilePhotoStatic;
export type InputRichBlock = InputRichBlockAnchor | InputRichBlockAnimation | InputRichBlockAudio | InputRichBlockBlockQuotation | InputRichBlockCollage | InputRichBlockDetails | InputRichBlockDivider | InputRichBlockFooter | InputRichBlockList | InputRichBlockMap | InputRichBlockMathematicalExpression | InputRichBlockParagraph | InputRichBlockPhoto | InputRichBlockPreformatted | InputRichBlockPullQuotation | InputRichBlockSectionHeading | InputRichBlockSlideshow | InputRichBlockTable | InputRichBlockThinking | InputRichBlockVideo | InputRichBlockVoiceNote;
export type InputStoryContent = InputStoryContentPhoto | InputStoryContentVideo;
export type MaybeInaccessibleMessage = InaccessibleMessage | Message;
export type MenuButton = MenuButtonCommands | MenuButtonDefault | MenuButtonWebApp;
export type MessageOrigin = MessageOriginChannel | MessageOriginChat | MessageOriginHiddenUser | MessageOriginUser;
export type OwnedGift = OwnedGiftRegular | OwnedGiftUnique;
export type PaidMedia = PaidMediaLivePhoto | PaidMediaPhoto | PaidMediaPreview | PaidMediaVideo;
export type PassportElementError = PassportElementErrorDataField | PassportElementErrorFile | PassportElementErrorFiles | PassportElementErrorFrontSide | PassportElementErrorReverseSide | PassportElementErrorSelfie | PassportElementErrorTranslationFile | PassportElementErrorTranslationFiles | PassportElementErrorUnspecified;
export type ReactionType = ReactionTypeCustomEmoji | ReactionTypeEmoji | ReactionTypePaid;
export type RevenueWithdrawalState = RevenueWithdrawalStateFailed | RevenueWithdrawalStatePending | RevenueWithdrawalStateSucceeded;
export type RichBlock = RichBlockAnchor | RichBlockAnimation | RichBlockAudio | RichBlockBlockQuotation | RichBlockCollage | RichBlockDetails | RichBlockDivider | RichBlockFooter | RichBlockList | RichBlockMap | RichBlockMathematicalExpression | RichBlockParagraph | RichBlockPhoto | RichBlockPreformatted | RichBlockPullQuotation | RichBlockSectionHeading | RichBlockSlideshow | RichBlockTable | RichBlockThinking | RichBlockVideo | RichBlockVoiceNote;
export type RichText = RichTextType | RichTextType[];
export type StoryAreaType = StoryAreaTypeLink | StoryAreaTypeLocation | StoryAreaTypeSuggestedReaction | StoryAreaTypeUniqueGift | StoryAreaTypeWeather;
export type TransactionPartner = TransactionPartnerAffiliateProgram | TransactionPartnerChat | TransactionPartnerFragment | TransactionPartnerOther | TransactionPartnerTelegramAds | TransactionPartnerTelegramApi | TransactionPartnerUser;

export interface AcceptedGiftTypes { gifts_from_channels: boolean, limited_gifts: boolean, premium_subscription: boolean, unique_gifts: boolean, unlimited_gifts: boolean }
export interface AffiliateInfo { affiliate_chat?: Chat, affiliate_user?: User, amount: number, commission_per_mille: number, nanostar_amount?: number }
export interface Animation { duration: number, file_id: string, file_name?: string, file_size?: number, file_unique_id: string, height: number, mime_type?: string, thumbnail?: PhotoSize, width: number }
export interface Audio { duration: number, file_id: string, file_name?: string, file_size?: number, file_unique_id: string, mime_type?: string, performer?: string, thumbnail?: PhotoSize, title?: string }
export interface BackgroundFillFreeformGradient { colors: number[], type: 'freeform_gradient' }
export interface BackgroundFillGradient { bottom_color: number, rotation_angle: number, top_color: number, type: 'gradient' }
export interface BackgroundFillSolid { color: number, type: 'solid' }
export interface BackgroundTypeChatTheme { theme_name: string, type: 'chat_theme' }
export interface BackgroundTypeFill { dark_theme_dimming: number, fill: BackgroundFill, type: 'fill' }
export interface BackgroundTypePattern { document: Document, fill: BackgroundFill, intensity: number, is_inverted?: true, is_moving?: true, type: 'pattern' }
export interface BackgroundTypeWallpaper { dark_theme_dimming: number, document: Document, is_blurred?: true, is_moving?: true, type: 'wallpaper' }
export interface Birthdate { day: number, month: number, year?: number }
export interface BotAccessSettings { added_users?: User[], is_access_restricted: boolean }
export interface BotCommand { command: string, description: string, is_ephemeral?: boolean }
export interface BotCommandScopeAllChatAdministrators { type: 'all_chat_administrators' }
export interface BotCommandScopeAllGroupChats { type: 'all_group_chats' }
export interface BotCommandScopeAllPrivateChats { type: 'all_private_chats' }
export interface BotCommandScopeChat { chat_id: number | string, type: 'chat' }
export interface BotCommandScopeChatAdministrators { chat_id: number | string, type: 'chat_administrators' }
export interface BotCommandScopeChatMember { chat_id: number | string, type: 'chat_member', user_id: number }
export interface BotCommandScopeDefault { type: 'default' }
export interface BotDescription { description: string }
export interface BotName { name: string }
export interface BotShortDescription { short_description: string }
export interface BotSubscriptionUpdated { invoice_payload: string, state: 'active' | 'canceled' | 'failed', user: User }
export interface BusinessBotRights { can_change_gift_settings?: true, can_convert_gifts_to_stars?: true, can_delete_all_messages?: true, can_delete_sent_messages?: true, can_edit_bio?: true, can_edit_name?: true, can_edit_profile_photo?: true, can_edit_username?: true, can_manage_stories?: true, can_read_messages?: true, can_reply?: true, can_transfer_and_upgrade_gifts?: true, can_transfer_stars?: true, can_view_gifts_and_stars?: true }
export interface BusinessConnection { date: number, id: string, is_enabled: boolean, rights?: BusinessBotRights, user: User, user_chat_id: number }
export interface BusinessIntro { message?: string, sticker?: Sticker, title?: string }
export interface BusinessLocation { address: string, location?: Location }
export interface BusinessMessagesDeleted { business_connection_id: string, chat: Chat, message_ids: number[] }
export interface BusinessOpeningHours { opening_hours: BusinessOpeningHoursInterval[], time_zone_name: string }
export interface BusinessOpeningHoursInterval { closing_minute: number, opening_minute: number }
export interface CallbackGame {}
export interface CallbackQuery { chat_instance: string, data?: string, from: User, game_short_name?: string, id: string, inline_message_id?: string, message?: MaybeInaccessibleMessage }
export interface Chat { first_name?: string, id: number, is_direct_messages?: true, is_forum?: true, last_name?: string, title?: string, type: 'channel' | 'group' | 'private' | 'supergroup', username?: string }
export interface ChatAdministratorRights { can_change_info: boolean, can_delete_messages: boolean, can_delete_stories: boolean, can_edit_messages?: boolean, can_edit_stories: boolean, can_invite_users: boolean, can_manage_chat: boolean, can_manage_direct_messages?: boolean, can_manage_tags?: boolean, can_manage_topics?: boolean, can_manage_video_chats: boolean, can_pin_messages?: boolean, can_post_messages?: boolean, can_post_stories: boolean, can_promote_members: boolean, can_restrict_members: boolean, can_send_welcome_messages: boolean, is_anonymous: boolean }
export interface ChatBackground { type: BackgroundType }
export interface ChatBoost { add_date: number, boost_id: string, expiration_date: number, source: ChatBoostSource }
export interface ChatBoostAdded { boost_count: number }
export interface ChatBoostRemoved { boost_id: string, chat: Chat, remove_date: number, source: ChatBoostSource }
export interface ChatBoostSourceGiftCode { source: 'gift_code', user: User }
export interface ChatBoostSourceGiveaway { giveaway_message_id: number, is_unclaimed?: true, prize_star_count?: number, source: 'giveaway', user?: User }
export interface ChatBoostSourcePremium { source: 'premium', user: User }
export interface ChatBoostUpdated { boost: ChatBoost, chat: Chat }
export interface ChatFullInfo { accent_color_id: number, accepted_gift_types: AcceptedGiftTypes, active_usernames?: string[], available_reactions?: ReactionType[], background_custom_emoji_id?: string, bio?: string, birthdate?: Birthdate, business_intro?: BusinessIntro, business_location?: BusinessLocation, business_opening_hours?: BusinessOpeningHours, can_send_paid_media?: true, can_set_sticker_set?: true, community?: Community, custom_emoji_sticker_set_name?: string, description?: string, emoji_status_custom_emoji_id?: string, emoji_status_expiration_date?: number, first_name?: string, first_profile_audio?: Audio, guard_bot?: User, has_aggressive_anti_spam_enabled?: true, has_hidden_members?: true, has_private_forwards?: true, has_protected_content?: true, has_restricted_voice_and_video_messages?: true, has_visible_history?: true, id: number, invite_link?: string, is_direct_messages?: true, is_forum?: true, join_by_request?: true, join_to_send_messages?: true, last_name?: string, linked_chat_id?: number, location?: ChatLocation, max_reaction_count: number, message_auto_delete_time?: number, paid_message_star_count?: number, parent_chat?: Chat, permissions?: ChatPermissions, personal_chat?: Chat, photo?: ChatPhoto, pinned_message?: Message, profile_accent_color_id?: number, profile_background_custom_emoji_id?: string, rating?: UserRating, slow_mode_delay?: number, sticker_set_name?: string, title?: string, type: 'channel' | 'group' | 'private' | 'supergroup', unique_gift_colors?: UniqueGiftColors, unrestrict_boost_count?: number, username?: string }
export interface ChatInviteLink { creates_join_request: boolean, creator: User, expire_date?: number, invite_link: string, is_primary: boolean, is_revoked: boolean, member_limit?: number, name?: string, pending_join_request_count?: number, subscription_period?: number, subscription_price?: number }
export interface ChatJoinRequest { bio?: string, chat: Chat, date: number, from: User, invite_link?: ChatInviteLink, query_id?: string, user_chat_id: number }
export interface ChatLocation { address: string, location: Location }
export interface ChatMemberAdministrator { can_be_edited: boolean, can_change_info: boolean, can_delete_messages: boolean, can_delete_stories: boolean, can_edit_messages?: boolean, can_edit_stories: boolean, can_invite_users: boolean, can_manage_chat: boolean, can_manage_direct_messages?: boolean, can_manage_tags?: boolean, can_manage_topics?: boolean, can_manage_video_chats: boolean, can_pin_messages?: boolean, can_post_messages?: boolean, can_post_stories: boolean, can_promote_members: boolean, can_restrict_members: boolean, can_send_welcome_messages: boolean, custom_title?: string, is_anonymous: boolean, status: 'administrator', user: User }
export interface ChatMemberBanned { status: 'kicked', until_date: number, user: User }
export interface ChatMemberLeft { status: 'left', user: User }
export interface ChatMemberMember { status: 'member', tag?: string, until_date?: number, user: User }
export interface ChatMemberOwner { custom_title?: string, is_anonymous: boolean, status: 'creator', user: User }
export interface ChatMemberRestricted { can_add_web_page_previews: boolean, can_change_info: boolean, can_edit_tag: boolean, can_invite_users: boolean, can_manage_topics: boolean, can_pin_messages: boolean, can_react_to_messages: boolean, can_send_audios: boolean, can_send_documents: boolean, can_send_messages: boolean, can_send_other_messages: boolean, can_send_photos: boolean, can_send_polls: boolean, can_send_video_notes: boolean, can_send_videos: boolean, can_send_voice_notes: boolean, is_member: boolean, status: 'restricted', tag?: string, until_date: number, user: User }
export interface ChatMemberUpdated { chat: Chat, date: number, from: User, invite_link?: ChatInviteLink, new_chat_member: ChatMember, old_chat_member: ChatMember, via_chat_folder_invite_link?: boolean, via_join_request?: boolean }
export interface ChatOwnerChanged { new_owner: User }
export interface ChatOwnerLeft { new_owner?: User }
export interface ChatPermissions { can_add_web_page_previews?: boolean, can_change_info?: boolean, can_edit_tag?: boolean, can_invite_users?: boolean, can_manage_topics?: boolean, can_pin_messages?: boolean, can_send_audios?: boolean, can_react_to_messages?: boolean, can_send_documents?: boolean, can_send_messages?: boolean, can_send_other_messages?: boolean, can_send_photos?: boolean, can_send_polls?: boolean, can_send_video_notes?: boolean, can_send_videos?: boolean, can_send_voice_notes?: boolean }
export interface ChatPhoto { big_file_id: string, big_file_unique_id: string, small_file_id: string, small_file_unique_id: string }
export interface ChatShared { chat_id: number, photo?: PhotoSize[], request_id: number, title?: string, username?: string }
export interface Checklist { others_can_add_tasks?: true, others_can_mark_tasks_as_done?: true, tasks: ChecklistTask[], title: string, title_entities?: MessageEntity[] }
export interface ChecklistTask { completed_by_chat?: Chat, completed_by_user?: User, completion_date?: number, id: number, text: string, text_entities?: MessageEntity[] }
export interface ChecklistTasksAdded { checklist_message?: Message, tasks: ChecklistTask[] }
export interface ChecklistTasksDone { checklist_message?: Message, marked_as_done_task_ids?: number[], marked_as_not_done_task_ids?: number[] }
export interface ChosenInlineResult { from: User, inline_message_id?: string, location?: Location, query: string, result_id: string }
export interface Community { id: number, name: string }
export interface CommunityChatAdded { community: Community }
export interface CommunityChatJoined { community: Community }
export interface CommunityChatRemoved {}
export interface Contact { first_name: string, last_name?: string, phone_number: string, user_id?: number, vcard?: string }
export interface CopyTextButton { text: string }
export interface Dice { emoji: string, value: number }
export interface DirectMessagePriceChanged { are_direct_messages_enabled: boolean, direct_message_star_count?: number }
export interface DirectMessagesTopic { topic_id: number, user: User }
export interface DisabledButton {}
export interface Document { file_id: string, file_name?: string, file_size?: number, file_unique_id: string, mime_type?: string, thumbnail?: PhotoSize }
export interface EncryptedCredentials { data: string, hash: string, secret: string }
export interface EncryptedPassportElement { data?: string, email?: string, files?: PassportFile[], front_side?: PassportFile, hash: string, phone_number?: string, reverse_side?: PassportFile, selfie?: PassportFile, translation?: PassportFile[], type: 'address' | 'bank_statement' | 'driver_license' | 'email' | 'identity_card' | 'internal_passport' | 'passport_registration' | 'passport' | 'personal_details' | 'phone_number' | 'rental_agreement' | 'temporary_registration' | 'utility_bill' }
export interface EphemeralMessageParameters { callback_query_id?: string, receiver_user_id: number, replace_callback_query_message?: boolean }
export interface ExternalReplyInfo { animation?: Animation, audio?: Audio, chat?: Chat, checklist?: Checklist, contact?: Contact, dice?: Dice, document?: Document, game?: Game, giveaway?: Giveaway, giveaway_winners?: GiveawayWinners, has_media_spoiler?: true, invoice?: Invoice, link_preview_options?: LinkPreviewOptions, live_photo?: LivePhoto, location?: Location, message_id?: number, origin: MessageOrigin, paid_media?: PaidMediaInfo, photo?: PhotoSize[], poll?: Poll, sticker?: Sticker, story?: Story, venue?: Venue, video?: Video, video_note?: VideoNote, voice?: Voice }
export interface File { file_id: string, file_path?: string, file_size?: number, file_unique_id: string }
export interface ForceReply { force_reply: true, input_field_placeholder?: string, selective?: boolean }
export interface ForumTopic { icon_color: number, icon_custom_emoji_id?: string, is_name_implicit?: true, message_thread_id: number, name: string }
export interface ForumTopicClosed {}
export interface ForumTopicCreated { icon_color: number, icon_custom_emoji_id?: string, is_name_implicit?: true, name: string }
export interface ForumTopicEdited { icon_custom_emoji_id?: string, name?: string }
export interface ForumTopicReopened {}
export interface Game { animation?: Animation, description: string, photo: PhotoSize[], text?: string, text_entities?: MessageEntity[], title: string }
export interface GameHighScore { position: number, score: number, user: User }
export interface GeneralForumTopicHidden {}
export interface GeneralForumTopicUnhidden {}
export interface Gift { background?: GiftBackground, has_colors?: true, id: string, is_premium?: true, personal_remaining_count?: number, personal_total_count?: number, publisher_chat?: Chat, remaining_count?: number, star_count: number, sticker: Sticker, total_count?: number, unique_gift_variant_count?: number, upgrade_star_count?: number }
export interface GiftBackground { center_color: number, edge_color: number, text_color: number }
export interface GiftInfo { can_be_upgraded?: true, convert_star_count?: number, entities?: MessageEntity[], gift: Gift, is_private?: true, is_upgrade_separate?: true, owned_gift_id?: string, prepaid_upgrade_star_count?: number, text?: string, unique_gift_number?: number }
export interface Gifts { gifts: Gift[] }
export interface Giveaway { chats: Chat[], country_codes?: string[], has_public_winners?: true, only_new_members?: true, premium_subscription_month_count?: number, prize_description?: string, prize_star_count?: number, winner_count: number, winners_selection_date: number }
export interface GiveawayCompleted { giveaway_message?: Message, is_star_giveaway?: true, unclaimed_prize_count?: number, winner_count: number }
export interface GiveawayCreated { prize_star_count?: number }
export interface GiveawayWinners { additional_chat_count?: number, chat: Chat, giveaway_message_id: number, only_new_members?: true, premium_subscription_month_count?: number, prize_description?: string, prize_star_count?: number, unclaimed_prize_count?: number, was_refunded?: true, winner_count: number, winners: User[], winners_selection_date: number }
export interface InaccessibleMessage { chat: Chat, message_id: number, date: 0 }
export interface InlineKeyboardButton { callback_data?: string, callback_game?: CallbackGame, copy_text?: CopyTextButton, icon_custom_emoji_id?: string, disabled?: DisabledButton, login_url?: LoginUrl, style?: 'danger' | 'primary' | 'success', switch_inline_query?: string, switch_inline_query_chosen_chat?: SwitchInlineQueryChosenChat, switch_inline_query_current_chat?: string, text: string, url?: string, web_app?: WebAppInfo }
export interface InlineKeyboardMarkup { force_reply?: boolean, inline_keyboard: InlineKeyboardButton[][] }
export interface InlineQuery { chat_type?: 'channel' | 'group' | 'private' | 'sender' | 'supergroup', from: User, id: string, location?: Location, offset: string, query: string }
export interface InlineQueryResultArticle { description?: string, id: string, input_message_content: InputMessageContent, reply_markup?: InlineKeyboardMarkup, thumbnail_height?: number, thumbnail_url?: string, thumbnail_width?: number, title: string, type: 'article', url?: string }
export interface InlineQueryResultAudio { audio_duration?: number, audio_url: string, caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, performer?: string, reply_markup?: InlineKeyboardMarkup, title: string, type: 'audio' }
export interface InlineQueryResultCachedAudio { audio_file_id: string, caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, type: 'audio' }
export interface InlineQueryResultCachedDocument { caption?: string, caption_entities?: MessageEntity[], description?: string, document_file_id: string, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, title: string, type: 'document' }
export interface InlineQueryResultCachedGif { caption?: string, caption_entities?: MessageEntity[], gif_file_id: string, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, title?: string, type: 'gif' }
export interface InlineQueryResultCachedMpeg4Gif { caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, mpeg4_file_id: string, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, title?: string, type: 'mpeg4_gif' }
export interface InlineQueryResultCachedPhoto { caption?: string, caption_entities?: MessageEntity[], description?: string, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, photo_file_id: string, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, title?: string, type: 'photo' }
export interface InlineQueryResultCachedSticker { id: string, input_message_content?: InputMessageContent, reply_markup?: InlineKeyboardMarkup, sticker_file_id: string, type: 'sticker' }
export interface InlineQueryResultCachedVideo { caption?: string, caption_entities?: MessageEntity[], description?: string, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, title: string, type: 'video', video_file_id: string }
export interface InlineQueryResultCachedVoice { caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, title: string, type: 'voice', voice_file_id: string }
export interface InlineQueryResultContact { first_name: string, id: string, input_message_content?: InputMessageContent, last_name?: string, phone_number: string, reply_markup?: InlineKeyboardMarkup, thumbnail_height?: number, thumbnail_url?: string, thumbnail_width?: number, type: 'contact', vcard?: string }
export interface InlineQueryResultDocument { caption?: string, caption_entities?: MessageEntity[], description?: string, document_url: string, id: string, input_message_content?: InputMessageContent, mime_type: 'application/pdf' | 'application/zip', parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, thumbnail_height?: number, thumbnail_url?: string, thumbnail_width?: number, title: string, type: 'document' }
export interface InlineQueryResultGame { game_short_name: string, id: string, reply_markup?: InlineKeyboardMarkup, type: 'game' }
export interface InlineQueryResultGif { caption?: string, caption_entities?: MessageEntity[], gif_duration?: number, gif_height?: number, gif_url: string, gif_width?: number, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, thumbnail_mime_type?: 'image/gif' | 'image/jpeg' | 'video/mp4', thumbnail_url: string, title?: string, type: 'gif' }
export interface InlineQueryResultLocation { heading?: number, horizontal_accuracy?: number, id: string, input_message_content?: InputMessageContent, latitude: number, live_period?: number, longitude: number, proximity_alert_radius?: number, reply_markup?: InlineKeyboardMarkup, thumbnail_height?: number, thumbnail_url?: string, thumbnail_width?: number, title: string, type: 'location' }
export interface InlineQueryResultMpeg4Gif { caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, mpeg4_duration?: number, mpeg4_height?: number, mpeg4_url: string, mpeg4_width?: number, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, thumbnail_mime_type?: 'image/gif' | 'image/jpeg' | 'video/mp4', thumbnail_url: string, title?: string, type: 'mpeg4_gif' }
export interface InlineQueryResultPhoto { caption?: string, caption_entities?: MessageEntity[], description?: string, id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, photo_height?: number, photo_url: string, photo_width?: number, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, thumbnail_url: string, title?: string, type: 'photo' }
export interface InlineQueryResultsButton { start_parameter?: string, text: string, web_app?: WebAppInfo }
export interface InlineQueryResultVenue { address: string, foursquare_id?: string, foursquare_type?: string, google_place_id?: string, google_place_type?: string, id: string, input_message_content?: InputMessageContent, latitude: number, longitude: number, reply_markup?: InlineKeyboardMarkup, thumbnail_height?: number, thumbnail_url?: string, thumbnail_width?: number, title: string, type: 'venue' }
export interface InlineQueryResultVideo { caption?: string, caption_entities?: MessageEntity[], description?: string, id: string, input_message_content?: InputMessageContent, mime_type: 'text/html' | 'video/mp4', parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean, thumbnail_url: string, title: string, type: 'video', video_duration?: number, video_height?: number, video_url: string, video_width?: number }
export interface InlineQueryResultVoice { caption?: string, caption_entities?: MessageEntity[], id: string, input_message_content?: InputMessageContent, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, title: string, type: 'voice', voice_duration?: number, voice_url: string }
export interface InputChecklist { others_can_add_tasks?: boolean, others_can_mark_tasks_as_done?: boolean, parse_mode?: ParseMode, tasks: InputChecklistTask[], title: string, title_entities?: MessageEntity[] }
export interface InputChecklistTask { id: number, parse_mode?: ParseMode, text: string, text_entities?: MessageEntity[] }
export interface InputContactMessageContent { first_name: string, last_name?: string, phone_number: string, vcard?: string }
export interface InputInvoiceMessageContent { currency: Currency | 'XTR', description: string, is_flexible?: boolean, max_tip_amount?: number, need_email?: boolean, need_name?: boolean, need_phone_number?: boolean, need_shipping_address?: boolean, payload: string, photo_height?: number, photo_size?: number, photo_url?: string, photo_width?: number, prices: LabeledPrice[], provider_data?: string, provider_token?: string, send_email_to_provider?: boolean, send_phone_number_to_provider?: boolean, suggested_tip_amounts?: number[], title: string }
export interface InputLocationMessageContent { heading?: number, horizontal_accuracy?: number, latitude: number, live_period?: number, longitude: number, proximity_alert_radius?: number }
export interface InputMediaAnimation { caption?: string, caption_entities?: MessageEntity[], duration?: number, has_spoiler?: boolean, height?: number, media: string, parse_mode?: ParseMode, show_caption_above_media?: boolean, thumbnail?: string, type: 'animation', width?: number }
export interface InputMediaAudio { caption?: string, caption_entities?: MessageEntity[], duration?: number, media: string, parse_mode?: ParseMode, performer?: string, thumbnail?: string, title?: string, type: 'audio' }
export interface InputMediaDocument { caption?: string, caption_entities?: MessageEntity[], disable_content_type_detection?: boolean, media: string, parse_mode?: ParseMode, thumbnail?: string, type: 'document' }
export interface InputMediaLink { type: 'link', url: string }
export interface InputMediaLivePhoto { caption?: string, caption_entities?: MessageEntity[], has_spoiler?: boolean; media: string, parse_mode?: ParseMode, photo: string, show_caption_above_media?: boolean, type: 'live_photo' }
export interface InputMediaLocation { horizontal_accuracy?: number, latitude: number, longitude: number, type: 'location' }
export interface InputMediaPhoto { caption?: string, caption_entities?: MessageEntity[], has_spoiler?: boolean, media: string, parse_mode?: ParseMode, show_caption_above_media?: boolean, type: 'photo' }
export interface InputMediaSticker { emoji?: string, media: string, type: 'sticker' }
export interface InputMediaVenue { address: string, foursquare_id?: string, foursquare_type?: string, google_place_id?: string, google_place_type?: string, latitude: number, longitude: number, title: string, type: 'venue' }
export interface InputMediaVideo { caption?: string, caption_entities?: MessageEntity[], cover?: string, duration?: number, has_spoiler?: boolean, height?: number, media: string, parse_mode?: ParseMode, show_caption_above_media?: boolean, start_timestamp?: number, supports_streaming?: boolean, thumbnail?: string, type: 'video', width?: number }
export interface InputMediaVoiceNote { caption?: string, caption_entities?: MessageEntity[], duration?: number, media: string, parse_mode?: ParseMode, type: 'voice_note' }
export interface InputPaidMediaLivePhoto { media: string, photo: string, type: 'live_photo' }
export interface InputPaidMediaPhoto { media: string, type: 'photo' }
export interface InputPaidMediaVideo { cover?: string, duration?: number, height?: number, media: string, start_timestamp?: number, supports_streaming?: boolean, thumbnail?: string, type: 'video', width?: number }
export interface InputPollOption { media?: InputPollOptionMedia, text: string, text_entities?: MessageEntity[], text_parse_mode?: ParseMode }
export interface InputProfilePhotoAnimated { animation: string, main_frame_timestamp?: number, type: 'animated' }
export interface InputProfilePhotoStatic { photo: string, type: 'static' }
export interface InputRichBlockAnchor { name: string, type: 'anchor' }
export interface InputRichBlockAnimation { animation: InputMediaAnimation, caption?: RichBlockCaption, type: 'animation' }
export interface InputRichBlockAudio { audio: InputMediaAudio, caption?: RichBlockCaption, type: 'audio' }
export interface InputRichBlockBlockQuotation { blocks: InputRichBlock[], credit?: RichText, type: 'blockquote' }
export interface InputRichBlockButtons { align?: 'center' | 'left' | 'right', buttons: RichMessageButton[], type: 'buttons' }
export interface InputRichBlockCollage { blocks: InputRichBlock[], caption?: RichBlockCaption, type: 'collage' }
export interface InputRichBlockDetails { blocks: InputRichBlock[], is_open?: true, summary: RichText, type: 'details' }
export interface InputRichBlockDivider { type: 'divider' }
export interface InputRichBlockDocument { caption?: RichBlockCaption, document: InputMediaDocument, type: 'document' }
export interface InputRichBlockExpandableBlockQuotation { credit?: RichText, text: RichText, type: 'expandable_blockquote' }
export interface InputRichBlockFooter { text: RichText, type: 'footer' }
export interface InputRichBlockList { items: InputRichBlockListItem[], type: 'list' }
export interface InputRichBlockListItem { blocks: InputRichBlock[], has_checkbox?: true, is_checked?: true, type?: '1' | 'A' | 'I' | 'a' | 'i', value?: number }
export interface InputRichBlockMap { caption?: RichBlockCaption, height: number, location: Location, type: 'map', width: number, zoom: number }
export interface InputRichBlockMathematicalExpression { expression: string, type: 'mathematical_expression' }
export interface InputRichBlockParagraph { text: RichText, type: 'paragraph' }
export interface InputRichBlockPhoto { caption?: RichBlockCaption, photo: InputMediaPhoto, type: 'photo' }
export interface InputRichBlockPreformatted { language?: string, text: RichText, type: 'pre' }
export interface InputRichBlockPullQuotation { credit?: RichText, text: RichText, type: 'pullquote' }
export interface InputRichBlockSectionHeading { size: 1 | 2 | 3 | 4 | 5 | 6, text: RichText, type: 'heading' }
export interface InputRichBlockSlideshow { blocks: InputRichBlock[], caption?: RichBlockCaption, type: 'slideshow' }
export interface InputRichBlockTable { caption?: RichText, cells: RichBlockTableCell[][], is_bordered?: true, is_compact?: true, is_striped?: true, type: 'table' }
export interface InputRichBlockThinking { text: RichText, type: 'thinking' }
export interface InputRichBlockVideo { caption?: RichBlockCaption, type: 'video', video: InputMediaVideo }
export interface InputRichBlockVoiceNote { caption?: RichBlockCaption, type: 'voice_note', voice_note: InputMediaVoiceNote }
export interface InputRichMessage { blocks?: InputRichBlock[], html?: string, is_rtl?: boolean, markdown?: string, media?: InputRichMessageMedia[], skip_entity_detection?: boolean }
export interface InputRichMessageContent { rich_message: InputRichMessage }
export interface InputRichMessageMedia { id: string, media: InputMediaAnimation | InputMediaAudio | InputMediaPhoto | InputMediaVideo | InputMediaVoiceNote }
export interface InputSticker { emoji_list: string[], format: 'animated' | 'static' | 'video', keywords?: string[], mask_position?: MaskPosition, sticker: string }
export interface InputStoryContentPhoto { photo: string, type: 'photo' }
export interface InputStoryContentVideo { cover_frame_timestamp?: number, duration?: number, is_animation?: boolean, type: string, video: 'video' }
export interface InputTextMessageContent { entities?: MessageEntity[], link_preview_options?: LinkPreviewOptions, message_text: string, parse_mode?: ParseMode }
export interface InputVenueMessageContent { address: string, foursquare_id?: string, foursquare_type?: string, google_place_id?: string, google_place_type?: string, latitude: number, longitude: number, title: string }
export interface Invoice { currency: Currency | 'XTR', description: string, start_parameter: string, title: string, total_amount: number }
export interface KeyboardButton { icon_custom_emoji_id?: string, request_chat?: KeyboardButtonRequestChat, request_contact?: boolean, request_location?: boolean, request_managed_bot?: KeyboardButtonRequestManagedBot, request_poll?: KeyboardButtonPollType, request_users?: KeyboardButtonRequestUsers, style?: 'danger' | 'primary' | 'success', text: string, web_app?: WebAppInfo }
export interface KeyboardButtonPollType { type: string }
export interface KeyboardButtonRequestChat { bot_administrator_rights?: ChatAdministratorRights, bot_is_member?: boolean, chat_has_username?: boolean, chat_is_channel: boolean, chat_is_created?: boolean, chat_is_forum?: boolean, request_id: number, request_photo?: boolean, request_title?: boolean, request_username?: boolean, user_administrator_rights?: ChatAdministratorRights }
export interface KeyboardButtonRequestManagedBot { request_id: number, suggested_name?: string, suggested_username?: string }
export interface KeyboardButtonRequestUsers { max_quantity?: number, request_id: number, request_name?: boolean, request_photo?: boolean, request_username?: boolean, user_is_bot?: boolean, user_is_premium?: boolean }
export interface LabeledPrice { amount: number, label: string }
export interface Link { url: string }
export interface LinkPreviewOptions { is_disabled?: boolean, prefer_large_media?: boolean, prefer_small_media?: boolean, show_above_text?: boolean, url?: string }
export interface LivePhoto { duration: number, file_id: string, file_size?: number, file_unique_id: string, height: number, mime_type?: string, photo?: PhotoSize[], width: number }
export interface Location { heading?: number, horizontal_accuracy?: number, latitude: number, live_period?: number, longitude: number, proximity_alert_radius?: number }
export interface LocationAddress { city?: string, country_code: string, state?: string, street?: string }
export interface LoginUrl { bot_username?: string, forward_text?: string, request_write_access?: boolean, url: string }
export interface ManagedBotCreated { bot: User }
export interface ManagedBotUpdated { bot: User, user: User }
export interface MaskPosition { point: 'chin' | 'eyes' | 'forehead' | 'mouth', scale: number, x_shift: number, y_shift: number }
export interface MenuButtonCommands { type: 'commands' }
export interface MenuButtonDefault { type: 'default' }
export interface MenuButtonWebApp { text: string, type: 'web_app', web_app: WebAppInfo }
export interface Message { animation?: Animation, audio?: Audio, author_signature?: string, boost_added?: ChatBoostAdded, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], channel_chat_created?: true, chat: Chat, chat_background_set?: ChatBackground, chat_owner_changed?: ChatOwnerChanged, chat_owner_left?: ChatOwnerLeft, chat_shared?: ChatShared, checklist?: Checklist, checklist_tasks_added?: ChecklistTasksAdded, checklist_tasks_done?: ChecklistTasksDone, community_chat_added?: CommunityChatAdded, community_chat_joined?: CommunityChatJoined, community_chat_removed?: CommunityChatRemoved, connected_website?: string, contact?: Contact, date: number, delete_chat_photo?: true, dice?: Dice, direct_message_price_changed?: DirectMessagePriceChanged, direct_messages_topic?: DirectMessagesTopic, document?: Document, edit_date?: number, effect_id?: string, entities?: MessageEntity[], ephemeral_message_id?: number, external_reply?: ExternalReplyInfo, forum_topic_closed?: ForumTopicClosed, forum_topic_created?: ForumTopicCreated, forum_topic_edited?: ForumTopicEdited, forum_topic_reopened?: ForumTopicReopened, forward_origin?: MessageOrigin, from?: User, game?: Game, general_forum_topic_hidden?: GeneralForumTopicHidden, general_forum_topic_unhidden?: GeneralForumTopicUnhidden, gift?: GiftInfo, gift_upgrade_sent?: GiftInfo, giveaway?: Giveaway, giveaway_completed?: GiveawayCompleted, giveaway_created?: GiveawayCreated, giveaway_winners?: GiveawayWinners, group_chat_created?: true, guest_bot_caller_chat?: Chat, guest_bot_caller_user?: User, guest_query_id?: string, has_media_spoiler?: true, has_protected_content?: true, invoice?: Invoice, is_automatic_forward?: true, is_from_offline?: true, is_paid_post?: true, is_topic_message?: true, left_chat_member?: User, link_preview_options?: LinkPreviewOptions, live_photo?: LivePhoto, location?: Location, managed_bot_created?: ManagedBotCreated, media_group_id?: string, message_auto_delete_timer_changed?: MessageAutoDeleteTimerChanged, message_id: number, message_thread_id?: number, migrate_from_chat_id?: number, migrate_to_chat_id?: number, new_chat_members?: User[], new_chat_photo?: PhotoSize[], new_chat_title?: string, paid_media?: PaidMediaInfo, paid_message_price_changed?: PaidMessagePriceChanged, paid_star_count?: number, passport_data?: PassportData, photo?: PhotoSize[], pinned_message?: MaybeInaccessibleMessage, poll?: Poll, poll_option_added?: PollOptionAdded, poll_option_deleted?: PollOptionDeleted, proximity_alert_triggered?: ProximityAlertTriggered, quote?: TextQuote, receiver_user?: User, refunded_payment?: RefundedPayment, reply_markup?: InlineKeyboardMarkup, reply_to_checklist_task_id?: number, reply_to_message?: Message, reply_to_poll_option_id?: string, reply_to_story?: Story, rich_message?: RichMessage, sender_boost_count?: number, sender_business_bot?: User, sender_chat?: Chat, sender_tag?: string, show_caption_above_media?: true, sticker?: Sticker, story?: Story, successful_payment?: SuccessfulPayment, suggested_post_approval_failed?: SuggestedPostApprovalFailed, suggested_post_approved?: SuggestedPostApproved, suggested_post_declined?: SuggestedPostDeclined, suggested_post_info?: SuggestedPostInfo, suggested_post_paid?: SuggestedPostPaid, suggested_post_refunded?: SuggestedPostRefunded, supergroup_chat_created?: true, text?: string, unique_gift?: UniqueGiftInfo, users_shared?: UsersShared, venue?: Venue, via_bot?: User, video?: Video, video_chat_ended?: VideoChatEnded, video_chat_participants_invited?: VideoChatParticipantsInvited, video_chat_scheduled?: VideoChatScheduled, video_chat_started?: VideoChatStarted, video_note?: VideoNote, voice?: Voice, web_app_data?: WebAppData, write_access_allowed?: WriteAccessAllowed }
export interface MessageAutoDeleteTimerChanged { message_auto_delete_time: number }
export interface MessageEntity { custom_emoji_id?: string, date_time_format?: string, language?: string, length: number, offset: number, type: 'blockquote' | 'bold' | 'bot_command' | 'cashtag' | 'code' | 'custom_emoji' | 'date_time' | 'email' | 'expandable_blockquote' | 'hashtag' | 'italic' | 'mention' | 'phone_number' | 'pre' | 'spoiler' | 'strikethrough' | 'text_link' | 'text_mention' | 'underline' | 'url', unix_time?: number, url?: string, user?: User }
export interface MessageGenerationStopped { chat: Chat, draft_id: number, message_thread_id?: number }
export interface MessageId { message_id: number }
export interface MessageOriginChannel { author_signature?: string, chat: Chat, date: number, message_id: number, type: 'channel' }
export interface MessageOriginChat { author_signature?: string, date: number, sender_chat: Chat, type: 'chat' }
export interface MessageOriginHiddenUser { date: number, sender_user_name: string, type: 'hidden_user' }
export interface MessageOriginUser { date: number, sender_user: User, type: 'user' }
export interface MessageReactionCountUpdated { chat: Chat, date: number, message_id: number, reactions: ReactionCount[] }
export interface MessageReactionUpdated { actor_chat?: Chat, chat: Chat, date: number, message_id: number, new_reaction: ReactionType[], old_reaction: ReactionType[], user?: User }
export interface OrderInfo { email?: string, name?: string, phone_number?: string, shipping_address?: ShippingAddress }
export interface OwnedGiftRegular { can_be_upgraded?: true, convert_star_count?: number, entities?: MessageEntity[], gift: Gift, is_private?: true, is_saved?: true, is_upgrade_separate?: true, owned_gift_id?: string, prepaid_upgrade_star_count?: number, send_date: number, sender_user?: User, text?: string, type: 'regular', unique_gift_number?: number, was_refunded?: true }
export interface OwnedGifts { gifts: OwnedGift[], next_offset?: string, total_count: number }
export interface OwnedGiftUnique { can_be_transferred?: true, gift: UniqueGift, is_saved?: true, next_transfer_date?: number, owned_gift_id?: string, send_date: number, sender_user?: User, transfer_star_count?: number, type: 'unique' }
export interface PaidMediaInfo { star_count: number, paid_media: PaidMedia[] }
export interface PaidMediaLivePhoto { live_photo: LivePhoto, type: 'live_photo' }
export interface PaidMediaPhoto { photo: PhotoSize[], type: 'photo' }
export interface PaidMediaPreview { duration?: number, height?: number, type: 'preview', width?: number }
export interface PaidMediaPurchased { from: User, paid_media_payload: string }
export interface PaidMediaVideo { type: 'video', video: Video }
export interface PaidMessagePriceChanged { paid_message_star_count: number }
export interface PassportData { credentials: EncryptedCredentials, data: EncryptedPassportElement[] }
export interface PassportElementErrorDataField { data_hash: string, field_name: string, message: string, source: 'data', type: 'address' | 'driver_license' | 'identity_card' | 'internal_passport' | 'passport' | 'personal_details' }
export interface PassportElementErrorFile { file_hash: string, message: string, source: 'file', type: 'bank_statement' | 'passport_registration' | 'rental_agreement' | 'temporary_registration' | 'utility_bill' }
export interface PassportElementErrorFiles { file_hashes: string[], message: string, source: 'files', type: 'bank_statement' | 'passport_registration' | 'rental_agreement' | 'temporary_registration' | 'utility_bill' }
export interface PassportElementErrorFrontSide { file_hash: string, message: string, source: 'front_side', type: 'driver_license' | 'identity_card' | 'internal_passport' | 'passport' }
export interface PassportElementErrorReverseSide { file_hash: string, message: string, source: 'reverse_side', type: 'driver_license' | 'identity_card' }
export interface PassportElementErrorSelfie { file_hash: string, message: string, source: 'selfie', type: 'driver_license' | 'identity_card' | 'internal_passport' | 'passport' }
export interface PassportElementErrorTranslationFile { file_hash: string, message: string, source: 'translation_file', type: 'bank_statement' | 'driver_license' | 'identity_card' | 'internal_passport' | 'passport' | 'passport_registration' | 'rental_agreement' | 'temporary_registration' | 'utility_bill' }
export interface PassportElementErrorTranslationFiles { file_hashes: string[], message: string, source: 'translation_files', type: 'bank_statement' | 'driver_license' | 'identity_card' | 'internal_passport' | 'passport' | 'passport_registration' | 'rental_agreement' | 'temporary_registration' | 'utility_bill' }
export interface PassportElementErrorUnspecified { element_hash: string, message: string, source: 'unspecified', type: string }
export interface PassportFile { file_date: number, file_id: string, file_size: number, file_unique_id: string }
export interface PhotoSize { file_id: string, file_size?: number, file_unique_id: string, height: number, width: number }
export interface Poll { allows_multiple_answers: boolean, allows_revoting: boolean, close_date?: number, correct_option_ids?: number[], country_codes?: string[], description?: string, description_entities?: MessageEntity[], explanation?: string, explanation_entities?: MessageEntity[], explanation_media?: PollMedia, id: string, is_anonymous: boolean, is_closed: boolean, media?: PollMedia, members_only: boolean, open_period?: number, options: PollOption[], question: string, question_entities?: MessageEntity[], total_voter_count: number, type: 'quiz' | 'regular' }
export interface PollAnswer { option_ids: number[], option_persistent_ids: string[], poll_id: string, user?: User, voter_chat?: Chat }
export interface PollMedia { animation?: Animation, audio?: Audio, document?: Document, link?: Link, live_photo?: LivePhoto, location?: Location, photo?: PhotoSize[], sticker?: Sticker, venue?: Venue, video?: Video }
export interface PollOption { added_by_chat?: Chat, added_by_user?: User, addition_date?: number, media?: PollMedia, persistent_id: string, text: string, text_entities?: MessageEntity[], voter_count: number }
export interface PollOptionAdded { option_persistent_id: string, option_text: string, option_text_entities?: MessageEntity[], poll_message?: MaybeInaccessibleMessage }
export interface PollOptionDeleted { option_persistent_id: string, option_text: string, option_text_entities?: MessageEntity[], poll_message?: MaybeInaccessibleMessage }
export interface PreCheckoutQuery { currency: Currency | 'XTR', from: User, id: string, invoice_payload: string, order_info?: OrderInfo, shipping_option_id?: string, total_amount: number }
export interface PreparedInlineMessage { expiration_date: number, id: string }
export interface PreparedKeyboardButton { id: string }
export interface ProximityAlertTriggered { distance: number, traveler: User, watcher: User }
export interface ReactionCount { total_count: number, type: ReactionType }
export interface ReactionTypeCustomEmoji { custom_emoji_id: string, type: 'custom_emoji' }
export interface ReactionTypeEmoji { emoji: '\u2603' | '\u26A1' | '\u270D' | '\u2764' | '\u2764\u200D\uD83D\uDD25' | '\uD83C\uDD92' | '\uD83C\uDF1A' | '\uD83C\uDF2D' | '\uD83C\uDF4C' | '\uD83C\uDF53' | '\uD83C\uDF7E' | '\uD83C\uDF83' | '\uD83C\uDF84' | '\uD83C\uDF85' | '\uD83C\uDF89' | '\uD83C\uDFC6' | '\uD83D\uDC33' | '\uD83D\uDC40' | '\uD83D\uDC4C' | '\uD83D\uDC4D' | '\uD83D\uDC4E' | '\uD83D\uDC4F' | '\uD83D\uDC68\u200D\uD83D\uDCBB' | '\uD83D\uDC7B' | '\uD83D\uDC7E' | '\uD83D\uDC85' | '\uD83D\uDC8A' | '\uD83D\uDC8B' | '\uD83D\uDC94' | '\uD83D\uDC98' | '\uD83D\uDCA9' | '\uD83D\uDCAF' | '\uD83D\uDD25' | '\uD83D\uDD4A' | '\uD83D\uDD95' | '\uD83D\uDDFF' | '\uD83D\uDE01' | '\uD83D\uDE07' | '\uD83D\uDE08' | '\uD83D\uDE0D' | '\uD83D\uDE0E' | '\uD83D\uDE10' | '\uD83D\uDE18' | '\uD83D\uDE21' | '\uD83D\uDE22' | '\uD83D\uDE28' | '\uD83D\uDE2D' | '\uD83D\uDE31' | '\uD83D\uDE34' | '\uD83D\uDE48' | '\uD83D\uDE49' | '\uD83D\uDE4A' | '\uD83D\uDE4F' | '\uD83E\uDD13' | '\uD83E\uDD14' | '\uD83E\uDD17' | '\uD83E\uDD1D' | '\uD83E\uDD21' | '\uD83E\uDD23' | '\uD83E\uDD28' | '\uD83E\uDD29' | '\uD83E\uDD2A' | '\uD83E\uDD2C' | '\uD83E\uDD2E' | '\uD83E\uDD2F' | '\uD83E\uDD37' | '\uD83E\uDD37\u200D\u2640' | '\uD83E\uDD37\u200D\u2642' | '\uD83E\uDD70' | '\uD83E\uDD71' | '\uD83E\uDD74' | '\uD83E\uDD84' | '\uD83E\uDEE1', type: 'emoji' }
export interface ReactionTypePaid { type: 'paid' }
export interface RefundedPayment { currency: 'XTR', invoice_payload: string, provider_payment_charge_id?: string, telegram_payment_charge_id: string, total_amount: number }
export interface ReplyKeyboardMarkup { force_reply?: boolean, input_field_placeholder?: string, is_persistent?: boolean, keyboard: KeyboardButton[][], one_time_keyboard?: boolean, resize_keyboard?: boolean, selective?: boolean }
export interface ReplyKeyboardRemove { remove_keyboard: true, selective?: boolean }
export interface ReplyParameters { allow_sending_without_reply?: boolean, chat_id?: number | string, checklist_task_id?: number, ephemeral_message_id?: number, message_id?: number, poll_option_id?: string, quote?: string, quote_entities?: MessageEntity[], quote_parse_mode?: ParseMode, quote_position?: number }
export interface ResponseParameters { migrate_to_chat_id?: number, retry_after?: number }
export interface RevenueWithdrawalStateFailed { type: 'failed' }
export interface RevenueWithdrawalStatePending { type: 'pending' }
export interface RevenueWithdrawalStateSucceeded { date: number, type: 'succeeded', url: string }
export interface RichBlockAnchor { name: string, type: 'anchor' }
export interface RichBlockAnimation { animation: Animation, caption?: RichBlockCaption, has_spoiler?: true, type: 'animation' }
export interface RichBlockAudio { audio: Audio, caption?: RichBlockCaption, type: 'audio' }
export interface RichBlockBlockQuotation { blocks: RichBlock[], credit?: RichText, type: 'blockquote' }
export interface RichBlockButtons { align?: 'center' | 'left' | 'right', buttons: RichMessageButton[], type: 'buttons' }
export interface RichBlockCollage { blocks: RichBlock[], caption?: RichBlockCaption, type: 'collage' }
export interface RichBlockCaption { credit?: RichText, text: RichText }
export interface RichBlockDetails { blocks: RichBlock[], is_open?: true, summary: RichText, type: 'details' }
export interface RichBlockDivider { type: 'divider' }
export interface RichBlockDocument { caption?: RichBlockCaption, document: Document, type: 'document' }
export interface RichBlockExpandableBlockQuotation { credit?: RichText, text: RichText, type: 'expandable_blockquote' }
export interface RichBlockFooter { text: RichText, type: 'footer' }
export interface RichBlockList { items: RichBlockListItem[], type: 'list' }
export interface RichBlockListItem { blocks: RichBlock[], has_checkbox?: true, is_checked?: true, label: string, value?: number, type?: '1' | 'A' | 'I' | 'a' | 'i' }
export interface RichBlockMap { caption?: RichBlockCaption, height: number, location: Location, type: 'map', width: number, zoom: 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 }
export interface RichBlockMathematicalExpression { expression: string, type: 'mathematical_expression' }
export interface RichBlockParagraph { text: RichText, type: 'paragraph' }
export interface RichBlockPhoto { caption?: RichBlockCaption, has_spoiler?: true, photo: PhotoSize[], type: 'photo' }
export interface RichBlockPreformatted { language?: string, text: RichText, type: 'pre' }
export interface RichBlockPullQuotation { credit?: RichText, text: RichText, type: 'pullquote' }
export interface RichBlockSectionHeading { size: 1 | 2 | 3 | 4 | 5 | 6, text: RichText, type: 'heading' }
export interface RichBlockSlideshow { blocks: RichBlock[], caption?: RichBlockCaption, type: 'slideshow' }
export interface RichBlockTable { caption?: RichText, cells: RichBlockTableCell[][], is_bordered?: true, is_compact?: true, is_striped?: true, type: 'table' }
export interface RichBlockTableCell { align: 'center' | 'left' | 'right', colspan?: number, is_header?: true, rowspan?: number, text?: RichText, valign: 'bottom' | 'middle' | 'top' }
export interface RichBlockThinking { text: RichText, type: 'thinking' }
export interface RichBlockVideo { caption?: RichText, has_spoiler?: true, video: Video, type: 'video' }
export interface RichBlockVoiceNote { caption?: RichText, voice_note: Voice, type: 'voice_note' }
export interface RichMessage { blocks: RichBlock[], is_rtl?: boolean }
export interface RichMessageButton { callback_data?: string, copy_text?: CopyTextButton, disabled?: DisabledButton, login_url?: LoginUrl, style?: 'danger' | 'link' | 'primary' | 'success', switch_inline_query?: string, switch_inline_query_chosen_chat?: SwitchInlineQueryChosenChat, switch_inline_query_current_chat?: string, text: RichText, url?: string, web_app?: WebAppInfo }
export interface RichTextAnchor { name: string, type: 'anchor' }
export interface RichTextAnchorLink { anchor_name: string, text: RichText, type: 'anchor_link' }
export interface RichTextBankCardNumber { bank_card_number: string, text: RichText, type: 'bank_card_number' }
export interface RichTextBold { text: RichText, type: 'bold' }
export interface RichTextBotCommand { bot_command: string, text: RichText, type: 'bot_command' }
export interface RichTextButton { button: RichMessageButton, type: 'button' }
export interface RichTextCashtag { cashtag: string, text: RichText, type: 'cashtag' }
export interface RichTextCode { text: RichText, type: 'code' }
export interface RichTextCustomEmoji { alternative_text: string, custom_emoji_id: string, type: 'custom_emoji' }
export interface RichTextDateTime { date_time_format: string, text: RichText, type: 'date_time', unix_time: number }
export interface RichTextEmailAddress { email_address: string, text: RichText, type: 'email_address' }
export interface RichTextHashtag { hashtag: string, text: RichText, type: 'hashtag' }
export interface RichTextItalic { text: RichText, type: 'italic' }
export interface RichTextMarked { text: RichText, type: 'marked' }
export interface RichTextMathematicalExpression { expression: string, type: 'mathematical_expression' }
export interface RichTextMention { text: RichText, type: 'mention', username: string }
export interface RichTextPhoneNumber { phone_number: string, text: RichText, type: 'phone_number' }
export interface RichTextReference { name: string, text: RichText, type: 'reference' }
export interface RichTextReferenceLink { reference_name: string, text: RichText, type: 'reference_link' }
export interface RichTextSpoiler { text: RichText, type: 'spoiler' }
export interface RichTextStrikethrough { text: RichText, type: 'strikethrough' }
export interface RichTextSubscript { text: RichText, type: 'subscript' }
export interface RichTextSuperscript { text: RichText, type: 'superscript' }
export interface RichTextTextMention { text: RichText, type: 'text_mention', user: User }
export interface RichTextUnderline { text: RichText, type: 'underline' }
export interface RichTextUrl { text: RichText, type: 'url', url: string }
export interface SentGuestMessage { inline_message_id: string }
export interface SentWebAppMessage { inline_message_id?: string }
export interface SharedUser { first_name?: string, last_name?: string, photo?: PhotoSize[], user_id: number, username?: string }
export interface ShippingAddress { city: string, country_code: string, post_code: string, state: string, street_line1: string, street_line2: string }
export interface ShippingOption { id: string, prices: LabeledPrice[], title: string }
export interface ShippingQuery { from: User, id: string, invoice_payload: string, shipping_address: ShippingAddress }
export interface StarAmount { amount: number, nanostar_amount?: number }
export interface StarTransaction { amount: number, date: number, id: string, nanostar_amount?: number, receiver?: TransactionPartner, source?: TransactionPartner }
export interface StarTransactions { transactions: StarTransaction[] }
export interface Sticker { custom_emoji_id?: string, emoji?: string, file_id: string, file_size?: number, file_unique_id: string, height: number, is_animated: boolean, is_video: boolean, mask_position?: MaskPosition, needs_repainting?: true, premium_animation?: File, set_name?: string, thumbnail?: PhotoSize, type: 'custom_emoji' | 'mask' | 'regular', width: number }
export interface StickerSet { name: string, sticker_type: 'custom_emoji' | 'mask' | 'regular', stickers: Sticker[], thumbnail?: PhotoSize, title: string }
export interface Story { chat: Chat, id: number }
export interface StoryArea { position: StoryAreaPosition, type: StoryAreaType }
export interface StoryAreaPosition { corner_radius_percentage: number, height_percentage: number, rotation_angle: number, width_percentage: number, x_percentage: number, y_percentage: number }
export interface StoryAreaTypeLink { type: 'link', url: string }
export interface StoryAreaTypeLocation { address?: LocationAddress, latitude: number, longitude: number, type: 'location' }
export interface StoryAreaTypeSuggestedReaction { is_dark?: boolean, is_flipped?: boolean, reaction_type: ReactionType, type: 'suggested_reaction' }
export interface StoryAreaTypeUniqueGift { name: string, type: 'unique_gift' }
export interface StoryAreaTypeWeather { background_color: number, emoji: string, temperature: number, type: 'weather' }
export interface SuccessfulPayment { currency: Currency | 'XTR', invoice_payload: string, is_first_recurring?: true, is_recurring?: true, order_info?: OrderInfo, provider_payment_charge_id: string, shipping_option_id?: string, subscription_expiration_date?: number, telegram_payment_charge_id: string, total_amount: number }
export interface SuggestedPostApprovalFailed { price: SuggestedPostPrice, suggested_post_message?: Message }
export interface SuggestedPostApproved { price?: SuggestedPostPrice, send_date: number, suggested_post_message?: Message }
export interface SuggestedPostDeclined { comment?: string, suggested_post_message?: Message }
export interface SuggestedPostInfo { price?: SuggestedPostPrice, send_date?: number, state: 'approved' | 'declined' | 'pending' }
export interface SuggestedPostPaid { amount?: number, currency: 'TON' | 'XTR', star_amount?: StarAmount, suggested_post_message?: Message }
export interface SuggestedPostParameters { price?: SuggestedPostPrice, send_date?: number }
export interface SuggestedPostPrice { amount: number, currency: 'TON' | 'XTR' }
export interface SuggestedPostRefunded { reason: 'payment_refunded' | 'post_deleted', suggested_post_message?: Message }
export interface SwitchInlineQueryChosenChat { allow_bot_chats?: boolean, allow_channel_chats?: boolean, allow_group_chats?: boolean, allow_user_chats?: boolean, query?: string }
export interface TextQuote { entities?: MessageEntity[], is_manual?: true, position: number, text: string }
export interface TransactionPartnerAffiliateProgram { commission_per_mille: number, sponsor_user?: User, type: 'affiliate_program' }
export interface TransactionPartnerChat { chat: Chat, gift?: Gift, type: 'chat' }
export interface TransactionPartnerFragment { type: 'fragment', withdrawal_state?: RevenueWithdrawalState }
export interface TransactionPartnerOther { type: 'other' }
export interface TransactionPartnerTelegramAds { type: 'telegram_ads' }
export interface TransactionPartnerTelegramApi { request_count: number, type: 'telegram_api' }
export interface TransactionPartnerUser { affiliate?: AffiliateInfo, gift?: Gift, invoice_payload?: string, paid_media?: PaidMedia[], paid_media_payload?: string, premium_subscription_duration?: number, subscription_period?: number, transaction_type: 'business_account_transfer' | 'gift_purchase' | 'invoice_payment' | 'paid_media_payment' | 'premium_purchase', type: 'user', user: User }
export interface UniqueGift { backdrop: UniqueGiftBackdrop, base_name: string, colors?: UniqueGiftColors, gift_id: string, is_burned?: true, is_from_blockchain?: true, is_premium?: true, model: UniqueGiftModel, name: string, number: number, publisher_chat?: Chat, symbol: UniqueGiftSymbol }
export interface UniqueGiftBackdrop { colors: UniqueGiftBackdropColors, name: string, rarity_per_mille: number }
export interface UniqueGiftBackdropColors { center_color: number, edge_color: number, symbol_color: number, text_color: number }
export interface UniqueGiftColors { dark_theme_main_color: number, dark_theme_other_colors: number[], light_theme_main_color: number, light_theme_other_colors: number[], model_custom_emoji_id: string, symbol_custom_emoji_id: string }
export interface UniqueGiftInfo { entities: MessageEntity[], gift: UniqueGift, is_private?: true, last_resale_amount?: number, last_resale_currency?: 'TON' | 'XTR', next_transfer_date?: number, origin: 'gifted_upgrade' | 'offer' | 'resale' | 'transfer' | 'upgrade', owned_gift_id?: string, text?: string, transfer_star_count?: number }
export interface UniqueGiftModel { name: string, rarity?: 'epic' | 'legendary' | 'rare' | 'uncommon', rarity_per_mille: number, sticker: Sticker }
export interface UniqueGiftSymbol { name: string, rarity_per_mille: number, sticker: Sticker }
export interface Update { business_connection?: BusinessConnection, business_message?: Message, callback_query?: CallbackQuery, channel_post?: Message, chat_boost?: ChatBoostUpdated, chat_join_request?: ChatJoinRequest, chat_member?: ChatMemberUpdated, chosen_inline_result?: ChosenInlineResult, deleted_business_messages?: BusinessMessagesDeleted, edited_business_message?: Message, edited_channel_post?: Message, edited_message?: Message, guest_message?: Message, inline_query?: InlineQuery, managed_bot?: ManagedBotUpdated, message?: Message, message_reaction?: MessageReactionUpdated, message_reaction_count?: MessageReactionCountUpdated, my_chat_member?: ChatMemberUpdated, poll?: Poll, poll_answer?: PollAnswer, pre_checkout_query?: PreCheckoutQuery, purchased_paid_media?: PaidMediaPurchased, removed_chat_boost?: ChatBoostRemoved, shipping_query?: ShippingQuery, subscription: BotSubscriptionUpdated, stopped_message_generation?: MessageGenerationStopped, update_id: number }
export interface User { added_to_attachment_menu?: true, allows_users_to_create_topics?: boolean, can_connect_to_business?: boolean, can_join_groups?: boolean, can_manage_bots?: boolean, can_read_all_group_messages?: boolean, first_name: string, has_main_web_app?: boolean, has_topics_enabled?: boolean, id: number, is_bot: boolean, is_premium?: true, language_code?: string, last_name?: string, supports_guest_queries?: boolean, supports_inline_queries?: boolean, supports_join_request_queries?: boolean, username?: string }
export interface UserChatBoosts { boosts: ChatBoost[] }
export interface UserProfileAudios { audios: Audio[], total_count: number }
export interface UserProfilePhotos { photos: PhotoSize[][], total_count: number }
export interface UserRating { current_level_rating: number, level: number, next_level_rating?: number, rating: number }
export interface UsersShared { request_id: number, users: SharedUser[] }
export interface Venue { address: string, foursquare_id?: string, foursquare_type?: string, google_place_id?: string, google_place_type?: string, location: Location, title: string }
export interface Video { cover?: PhotoSize[], duration: number, file_id: string, file_name?: string, file_size?: number, file_unique_id: string, height: number, mime_type?: string, qualities?: VideoQuality[], start_timestamp?: number, thumbnail?: PhotoSize, width: number }
export interface VideoChatEnded { duration: number }
export interface VideoChatParticipantsInvited { users: User[] }
export interface VideoChatScheduled { start_date: number }
export interface VideoChatStarted {}
export interface VideoNote { duration: number, file_id: string, file_size?: number, file_unique_id: string, length: number, thumbnail?: PhotoSize }
export interface VideoQuality { codec: string, file_id: string, file_size?: number, file_unique_id: string, height: number, width: number }
export interface Voice { duration: number, file_id: string, file_size?: number, file_unique_id: string, mime_type?: string }
export interface WebAppData { button_text: string, data: string }
export interface WebAppInfo { url: string }
export interface WebhookInfo { allowed_updates?: string[], has_custom_certificate: boolean, ip_address?: string, last_error_date?: number, last_error_message?: string, last_synchronization_error_date?: number, max_connections?: number, pending_update_count: number, url: string }
export interface WriteAccessAllowed { from_attachment_menu?: boolean, from_request?: boolean, web_app_name?: string }

export interface AddStickerToSetParams { name: string, sticker: InputSticker, user_id: number }
export interface AnswerCallbackQueryParams { cache_time?: number, callback_query_id: string, show_alert?: boolean, text?: string, url?: string }
export interface AnswerChatJoinRequestQueryParams { chat_join_request_query_id: string, result: 'approve' | 'decline' | 'queue' }
export interface AnswerGuestQueryParams { guest_query_id: string, result: InlineQueryResult }
export interface AnswerInlineQueryParams { button?: InlineQueryResultsButton, cache_time?: number, inline_query_id: string, is_personal?: boolean, next_offset?: string, results: InlineQueryResult[] }
export interface AnswerPreCheckoutQueryParams { error_message?: string, ok: boolean, pre_checkout_query_id: string }
export interface AnswerShippingQueryParams { error_message?: string, ok: boolean, shipping_options?: ShippingOption[], shipping_query_id: string }
export interface AnswerWebAppQueryParams { result: InlineQueryResult, web_app_query_id: string }
export interface ApproveChatJoinRequestParams { chat_id: number | string, user_id: number }
export interface ApproveSuggestedPostParams { chat_id: number, message_id: number, send_date?: number }
export interface BanChatMemberParams { chat_id: number | string, revoke_messages?: boolean, until_date?: number, user_id: number }
export interface BanChatSenderChatParams { chat_id: number | string, sender_chat_id: number }
export interface CloseForumTopicParams { chat_id: number | string, message_thread_id: number }
export interface CloseGeneralForumTopicParams { chat_id: number | string }
export interface ConvertGiftToStarsParams { business_connection_id: string, owned_gift_id: string }
export interface CopyMessageParams { allow_paid_broadcast?: boolean, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, from_chat_id: number | string, message_effect_id?: string, message_id: number, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, suggested_post_parameters?: SuggestedPostParameters, video_start_timestamp?: number }
export interface CopyMessagesParams { chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, from_chat_id: number | string, message_ids: number[], message_thread_id?: number, protect_content?: boolean, remove_caption?: boolean }
export interface CreateChatInviteLinkParams { chat_id: number | string,  creates_join_request?: boolean,  expire_date?: number,  member_limit?: number,  name?: string }
export interface CreateChatSubscriptionInviteLinkParams { chat_id: number | string, name?: string, subscription_period: number, subscription_price: number }
export interface CreateForumTopicParams { chat_id: number | string, icon_color?: 0x6FB9F0 | 0x8EEE98 | 0xCB86DB | 0xFB6F5F | 0xFF93B2 | 0xFFD67E; icon_custom_emoji_id?: string, name: string }
export interface CreateInvoiceLinkParams { business_connection_id?: string, currency: Currency | 'XTR', description: string, is_flexible?: boolean, max_tip_amount?: number, need_email?: boolean, need_name?: boolean, need_phone_number?: boolean, need_shipping_address?: boolean, payload: string, photo_height?: number, photo_size?: number, photo_url?: string, photo_width?: number, prices: LabeledPrice[], provider_data?: string, provider_token?: string, send_email_to_provider?: boolean, send_phone_number_to_provider?: boolean, subscription_period?: number, suggested_tip_amounts?: number[], title: string }
export interface CreateNewStickerSetParams { name: string, needs_repainting?: boolean, sticker_type?: 'custom_emoji' | 'mask' | 'regular', stickers: InputSticker[], title: string, user_id: number }
export interface DeclineChatJoinRequestParams { chat_id: number | string, user_id: number }
export interface DeclineSuggestedPostParams { chat_id: number, message_id: number, comment?: string }
export interface DeleteAllMessageReactionsParams { actor_chat_id?: number, chat_id: number | string, user_id?: number }
export interface DeleteBusinessMessagesParams { business_connection_id: string, message_ids: number[] }
export interface DeleteChatPhotoParams { chat_id: number | string }
export interface DeleteChatStickerSetParams { chat_id: number | string }
export interface DeleteEphemeralMessageParams { chat_id: number | string, ephemeral_message_id: number, receiver_user_id: number }
export interface DeleteForumTopicParams { chat_id: number | string, message_thread_id: number }
export interface DeleteMessageParams { chat_id: number | string, message_id: number }
export interface DeleteMessageReactionParams { actor_chat_id?: number, chat_id: number | string, message_id: number, user_id?: number }
export interface DeleteMessagesParams { chat_id: number | string, message_ids: number[] }
export interface DeleteMyCommandsParams { language_code?: string, scope?: BotCommandScope }
export interface DeleteStickerFromSetParams { sticker: string }
export interface DeleteStickerSetParams { name: string }
export interface DeleteStoryParams { business_connection_id: string, story_id: number }
export interface DeleteWebhookParams { drop_pending_updates?: boolean }
export interface EditChatInviteLinkParams { chat_id: number | string,  creates_join_request?: boolean,  expire_date?: number,  invite_link: string,  member_limit?: number,  name?: string }
export interface EditChatSubscriptionInviteLinkParams { chat_id: number | string, invite_link: string, name?: string }
export interface EditEphemeralMessageCaptionParams { caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, ephemeral_message_id: number, parse_mode?: ParseMode, receiver_user_id: number, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean }
export interface EditEphemeralMessageMediaParams { chat_id: number | string, ephemeral_message_id: number, media: InputMedia, receiver_user_id: number, reply_markup?: InlineKeyboardMarkup }
export interface EditEphemeralMessageReplyMarkupParams { chat_id: number | string, ephemeral_message_id: number, receiver_user_id: number, reply_markup?: InlineKeyboardMarkup }
export interface EditEphemeralMessageTextParams { chat_id: number | string, entities?: MessageEntity[], ephemeral_message_id: number, link_preview_options?: LinkPreviewOptions, parse_mode?: ParseMode, receiver_user_id: number, reply_markup?: InlineKeyboardMarkup, rich_message?: InputRichMessage, text: string }
export interface EditForumTopicParams { chat_id: number | string, icon_custom_emoji_id?: string, message_thread_id: number, name?: string }
export interface EditGeneralForumTopicParams { chat_id: number | string, message_thread_id: number }
export interface EditMessageCaptionParams { business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id?: number | string, inline_message_id?: string, message_id?: number, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, show_caption_above_media?: boolean }
export interface EditMessageChecklistParams { business_connection_id: string, chat_id: number, checklist: InputChecklist, message_id: number, reply_markup?: InlineKeyboardMarkup }
export interface EditMessageLiveLocationParams { business_connection_id?: string, chat_id?: number | string, heading?: number, horizontal_accuracy?: number, inline_message_id?: string, latitude: number, live_period?: number, longitude: number, message_id?: number, proximity_alert_radius?: number, reply_markup?: InlineKeyboardMarkup }
export interface EditMessageMediaParams { business_connection_id?: string, chat_id?: number | string, inline_message_id?: string, media: InputMedia, message_id?: number, reply_markup?: InlineKeyboardMarkup }
export interface EditMessageReplyMarkupParams { business_connection_id?: string, chat_id?: number | string, inline_message_id?: string, message_id?: number, reply_markup?: InlineKeyboardMarkup }
export interface EditMessageTextParams { business_connection_id?: string, chat_id?: number | string, entities?: MessageEntity[], inline_message_id?: string, link_preview_options?: LinkPreviewOptions, message_id?: number, parse_mode?: ParseMode, reply_markup?: InlineKeyboardMarkup, rich_message?: InputRichMessage, text?: string }
export interface EditStoryParams { areas?: StoryArea[], business_connection_id: string, caption?: string, caption_entities?: MessageEntity[], content: InputStoryContent, parse_mode?: ParseMode, story_id: number }
export interface EditUserStarSubscriptionParams { is_canceled: boolean, telegram_payment_charge_id: string, user_id: number }
export interface ExportChatInviteLinkParams { chat_id: number | string }
export interface ForwardMessageParams { chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, from_chat_id: number | string, message_effect_id?: string, message_id: number, message_thread_id?: number, protect_content?: boolean, suggested_post_parameters?: SuggestedPostParameters, video_start_timestamp?: number }
export interface ForwardMessagesParams { chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, from_chat_id: number | string, message_ids: number[], message_thread_id?: number, protect_content?: boolean }
export interface GetBusinessAccountGiftsParams { business_connection_id: string, exclude_from_blockchain?: boolean, exclude_limited_non_upgradable?: boolean, exclude_limited_upgradable?: boolean, exclude_saved?: boolean, exclude_unique?: boolean, exclude_unlimited?: boolean, exclude_unsaved?: boolean, limit?: number, offset?: string, sort_by_price?: boolean }
export interface GetBusinessAccountStarBalanceParams { business_connection_id: string }
export interface GetBusinessConnectionParams { business_connection_id: string }
export interface GetChatAdministratorsParams { chat_id: number | string, return_bots?: boolean }
export interface GetChatGiftsParams { chat_id: number | string, exclude_from_blockchain?: boolean, exclude_limited_non_upgradable?: boolean, exclude_limited_upgradable?: boolean, exclude_saved?: boolean, exclude_unique?: boolean, exclude_unlimited?: boolean, exclude_unsaved?: boolean, limit?: number, offset?: string, sort_by_price?: boolean }
export interface GetChatMemberCountParams { chat_id: number | string }
export interface GetChatMemberParams { chat_id: number | string, user_id: number }
export interface GetChatMenuButtonParams { chat_id?: number }
export interface GetChatParams { chat_id: number | string }
export interface GetCustomEmojiStickersParams { custom_emoji_ids: string[] }
export interface GetFileParams { file_id: string }
export interface GetGameHighScoresParams { chat_id?: number, inline_message_id?: string, message_id?: number, user_id: number }
export interface GetManagedBotAccessSettingsParams { user_id: number }
export interface GetManagedBotTokenParams { user_id: number }
export interface GetMyCommandsParams { language_code?: string, scope?: BotCommandScope }
export interface GetMyDefaultAdministratorRightsParams { for_channels?: boolean }
export interface GetMyDescriptionParams { language_code?: string }
export interface GetMyNameParams { language_code?: string }
export interface GetMyShortDescriptionParams { language_code?: string }
export interface GetStarTransactionsParams { limit?: number, offset?: number }
export interface GetStickerSetParams { name: string }
export interface GetUpdatesParams { allowed_updates?: string[], limit?: number, offset?: number, timeout?: number }
export interface GetUserChatBoostsParams { chat_id: number | string, user_id: number }
export interface GetUserGiftsParams { exclude_from_blockchain?: boolean, exclude_limited_non_upgradable?: boolean, exclude_limited_upgradable?: boolean, exclude_unique?: boolean, exclude_unlimited?: boolean, limit?: number, offset?: string, sort_by_price?: boolean, user_id: number }
export interface GetUserPersonalChatMessagesParams { limit: number, user_id: number }
export interface GetUserProfileAudiosParams { limit?: number, offset?: number, user_id: number }
export interface GetUserProfilePhotosParams { limit?: number, offset?: number, user_id: number }
export interface GiftPremiumSubscriptionParams { month_count: 3 | 6 | 12, star_count: 1000 | 1500 | 2500, text?: string, text_entities?: MessageEntity[], text_parse_mode?: ParseMode, user_id: number }
export interface HideGeneralForumTopicParams { chat_id: number | string }
export interface LeaveChatParams { chat_id: number | string }
export interface PinChatMessageParams { business_connection_id?: string, chat_id: number | string, disable_notification?: boolean, message_id: number }
export interface PostStoryParams { active_period: 21600 | 43200 | 86400 | 172800, areas?: StoryArea[], business_connection_id: string, caption?: string, caption_entities?: MessageEntity[], content: InputStoryContent, parse_mode?: ParseMode, post_to_chat_page?: boolean, protect_content?: boolean }
export interface PromoteChatMemberParams { can_change_info?: boolean, can_delete_messages?: boolean, can_delete_stories?: boolean, can_edit_messages?: boolean, can_edit_stories?: boolean, can_invite_users?: boolean, can_manage_chat?: boolean, can_manage_direct_messages?: boolean, can_manage_tags?: boolean, can_manage_topics?: boolean, can_manage_video_chats?: boolean, can_pin_messages?: boolean, can_post_messages?: boolean, can_post_stories?: boolean, can_promote_members?: boolean, can_restrict_members?: boolean, can_send_welcome_messages?: boolean, chat_id: number | string, is_anonymous?: boolean, user_id: number }
export interface ReadBusinessMessageParams { business_connection_id: string, chat_id: number, message_id: number }
export interface RefundStarPaymentParams { telegram_payment_charge_id: string, user_id: number }
export interface RemoveBusinessAccountProfilePhotoParams { business_connection_id: string, is_public?: boolean }
export interface RemoveChatVerificationParams { chat_id: number | string }
export interface RemoveUserVerificationParams { user_id: number }
export interface ReopenForumTopicParams { chat_id: number | string, message_thread_id: number }
export interface ReopenGeneralForumTopicParams { chat_id: number | string }
export interface ReplaceManagedBotTokenParams { user_id: number }
export interface ReplaceStickerInSetParams { name: string, old_sticker: string, sticker: InputSticker, user_id: number }
export interface RepostStoryParams { active_period: 21600 | 43200 | 86400 | 172800, business_connection_id: string, from_chat_id: number, from_story_id: number, post_to_chat_page?: boolean, protect_content?: boolean }
export interface RestrictChatMemberParams { chat_id: number | string, permissions: ChatPermissions, until_date?: number, use_independent_chat_permissions?: boolean, user_id: number }
export interface RevokeChatInviteLinkParams { chat_id: number | string, invite_link: string }
export interface SavePreparedInlineMessageParams { allow_bot_chats?: boolean, allow_channel_chats?: boolean, allow_group_chats?: boolean, allow_user_chats?: boolean, result: InlineQueryResult, user_id: number }
export interface SavePreparedKeyboardButtonParams { button: KeyboardButton, user_id: number }
export interface SendAnimationParams {
  allow_paid_broadcast?: boolean, animation: InputFile | string, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, duration?: number, ephemeral_message_parameters?: EphemeralMessageParameters, has_spoiler?: boolean, height?: number, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, suggested_post_parameters?: SuggestedPostParameters, thumbnail?: InputFile | string, width?: number,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendAudioParams {
  allow_paid_broadcast?: boolean, audio: InputFile | string, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, duration?: number, ephemeral_message_parameters?: EphemeralMessageParameters, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, performer?: string, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, thumbnail?: InputFile | string, title?: string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendChatActionParams { action: 'choose_sticker' | 'find_location' | 'record_video' | 'record_video_note' | 'record_voice' | 'typing' | 'upload_document' | 'upload_photo' | 'upload_video' | 'upload_video_note' | 'upload_voice', business_connection_id?: string, chat_id: number | string, message_thread_id?: number }
export interface SendChatJoinRequestWebAppParams { chat_join_request_query_id: string, web_app_url: string }
export interface SendChecklistParams { business_connection_id: string, chat_id: number, checklist: InputChecklist, disable_notification?: boolean, message_effect_id?: string, protect_content?: boolean, reply_markup?: InlineKeyboardMarkup, reply_parameters?: ReplyParameters }
export interface SendContactParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, first_name: string, last_name?: string, message_effect_id?: string, message_thread_id?: number, phone_number: string, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, vcard?: string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendDiceParams { allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, emoji?: '\u26BD' | '\uD83C\uDFAF' | '\uD83C\uDFB0' | '\uD83C\uDFB2' | '\uD83C\uDFB3' | '\uD83C\uDFC0', message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters }
export interface SendDocumentParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_content_type_detection?: boolean, disable_notification?: boolean, document: InputFile | string, ephemeral_message_parameters?: EphemeralMessageParameters, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, thumbnail?: InputFile | string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendGameParams { allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number, disable_notification?: boolean, game_short_name: string, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: InlineKeyboardMarkup, reply_parameters?: ReplyParameters }
export interface SendGiftParams { chat_id?: number | string, gift_id: string, pay_for_upgrade?: boolean, text?: string, text_entities?: MessageEntity[], text_parse_mode?: ParseMode, user_id?: number }
export interface SendInvoiceParams { allow_paid_broadcast?: boolean, chat_id: number | string, currency: Currency | 'XTR', description: string, direct_messages_topic_id?: number, disable_notification?: boolean, is_flexible?: boolean, max_tip_amount?: number, message_effect_id?: string, message_thread_id?: number, need_email?: boolean, need_name?: boolean, need_phone_number?: boolean, need_shipping_address?: boolean, payload: string, photo_height?: number, photo_size?: number, photo_url?: string, photo_width?: number, prices: LabeledPrice[], protect_content?: boolean, provider_data?: string, provider_token?: string, reply_markup?: InlineKeyboardMarkup, reply_parameters?: ReplyParameters, send_email_to_provider?: boolean, send_phone_number_to_provider?: boolean, start_parameter?: string, suggested_post_parameters?: SuggestedPostParameters, suggested_tip_amounts?: number[], title: string }
export interface SendLivePhotoParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, has_spoiler?: boolean, live_photo: InputFile | string, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, photo: InputFile | string, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, suggested_post_parameters?: SuggestedPostParameters,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendLocationParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, heading?: number, horizontal_accuracy?: number, latitude: number, live_period?: number, longitude: number, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, proximity_alert_radius?: number, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendMediaGroupParams { allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, media: (InputMediaAudio | InputMediaDocument | InputMediaLivePhoto | InputMediaPhoto | InputMediaVideo)[], message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_parameters?: ReplyParameters }
export interface SendMessageDraftParams { can_stop?: boolean, chat_id: number, draft_id: number, entities?: MessageEntity[], keep_on_stop?: boolean, message_thread_id?: number, parse_mode?: ParseMode, text: string }
export interface SendMessageParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, entities?: MessageEntity[], ephemeral_message_parameters?: EphemeralMessageParameters, link_preview_options?: LinkPreviewOptions, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, text: string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendPaidMediaParams { allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, media: InputPaidMedia[], message_thread_id?: number, parse_mode?: ParseMode, payload?: string, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, star_count: number, suggested_post_parameters?: SuggestedPostParameters }
export interface SendPhotoParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, has_spoiler?: boolean, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, photo: InputFile | string, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, suggested_post_parameters?: SuggestedPostParameters,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendPollParams { allow_adding_options?: boolean, allow_paid_broadcast?: boolean, allows_multiple_answers?: boolean, allows_revoting?: boolean, business_connection_id?: string, chat_id: number | string, close_date?: number, correct_option_ids?: number[], country_codes?: string[], description?: string, description_parse_mode?: ParseMode, description_entities?: MessageEntity[], disable_notification?: boolean, explanation?: string, explanation_entities?: MessageEntity[], explanation_media?: InputPollMedia, explanation_parse_mode?: ParseMode, hide_results_until_closes?: boolean, is_anonymous?: boolean, is_closed?: boolean, media?: InputPollMedia, members_only?: boolean, message_effect_id?: string, message_thread_id?: number, open_period?: number, options: InputPollOption[], protect_content?: boolean, question: string, question_entities?: MessageEntity[], question_parse_mode?: string, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, shuffle_options?: boolean, type?: 'regular' | 'quiz' }
export interface SendRichMessageDraftParams { can_stop?: boolean, chat_id: number, draft_id: number, keep_on_stop?: boolean, message_thread_id?: number, rich_message: InputRichMessage }
export interface SendRichMessageParams { allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, rich_message: InputRichMessage, suggested_post_parameters?: SuggestedPostParameters }
export interface SendStickerParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, emoji?: string, ephemeral_message_parameters?: EphemeralMessageParameters, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, sticker: InputFile | string, suggested_post_parameters?: SuggestedPostParameters,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendVenueParams {
  address: string, allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, ephemeral_message_parameters?: EphemeralMessageParameters, foursquare_id?: string, foursquare_type?: string, google_place_id?: string, google_place_type?: string, latitude: number, longitude: number, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, title: string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendVideoNoteParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, duration?: number, ephemeral_message_parameters?: EphemeralMessageParameters, length?: number, message_effect_id?: string, message_thread_id?: number, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, thumbnail?: InputFile | string, video_note: InputFile | string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendVideoParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, cover?: InputFile | string, direct_messages_topic_id?: number, disable_notification?: boolean, duration?: number, ephemeral_message_parameters?: EphemeralMessageParameters, has_spoiler?: boolean, height?: number, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, show_caption_above_media?: boolean, start_timestamp?: number, suggested_post_parameters?: SuggestedPostParameters, supports_streaming?: boolean, thumbnail?: InputFile | string, video: InputFile | string, width?: number,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SendVoiceParams {
  allow_paid_broadcast?: boolean, business_connection_id?: string, caption?: string, caption_entities?: MessageEntity[], chat_id: number | string, direct_messages_topic_id?: number, disable_notification?: boolean, duration?: number, ephemeral_message_parameters?: EphemeralMessageParameters, message_effect_id?: string, message_thread_id?: number, parse_mode?: ParseMode, protect_content?: boolean, reply_markup?: ReplyMarkup, reply_parameters?: ReplyParameters, suggested_post_parameters?: SuggestedPostParameters, voice: InputFile | string,
  /** @deprecated since Bot API 10.3 */ callback_query_id?: string,
  /** @deprecated since Bot API 10.3 */ receiver_user_id?: number
}
export interface SetBusinessAccountBioParams { bio?: string, business_connection_id: string }
export interface SetBusinessAccountGiftSettingsParams { accepted_gift_types: AcceptedGiftTypes, business_connection_id: string, show_gift_button: boolean }
export interface SetBusinessAccountNameParams { business_connection_id: string, first_name: string, last_name?: string }
export interface SetBusinessAccountProfilePhotoParams { business_connection_id: string, is_public?: boolean, photo: InputProfilePhoto }
export interface SetBusinessAccountUsernameParams { business_connection_id: string, username?: string }
export interface SetChatAdministratorCustomTitleParams { chat_id: number | string, custom_title: string, user_id: number }
export interface SetChatDescriptionParams { chat_id: number | string, description?: string }
export interface SetChatMemberTagParams { chat_id: number | string, tag?: string, user_id: number }
export interface SetChatMenuButtonParams { chat_id?: number, menu_button?: MenuButton }
export interface SetChatPermissionsParams { chat_id: number | string, permissions: ChatPermissions, use_independent_chat_permissions?: boolean }
export interface SetChatPhotoParams { chat_id: number | string, photo: InputFile }
export interface SetChatStickerSetParams { chat_id: number | string, sticker_set_name: string }
export interface SetChatTitleParams { chat_id: number | string, title: string }
export interface SetCustomEmojiStickerSetThumbnailParams { custom_emoji_id?: string, name: string }
export interface SetGameScoreParams { chat_id?: number, disable_edit_message?: boolean, force?: boolean, inline_message_id?: string, message_id?: number, score: number, user_id: number }
export interface SetManagedBotAccessSettingsParams { added_user_ids?: number[], is_access_restricted: boolean, user_id: number }
export interface SetMessageReactionParams { chat_id: number | string, is_big?: boolean, message_id: number, reaction?: ReactionType[] }
export interface SetMyCommandsParams { commands: BotCommand[], language_code?: string, scope?: BotCommandScope }
export interface SetMyDefaultAdministratorRightsParams { for_channels?: boolean, rights?: ChatAdministratorRights }
export interface SetMyDescriptionParams { description?: string, language_code?: string }
export interface SetMyNameParams { language_code?: string, name?: string }
export interface SetMyProfilePhotoParams { photo: InputProfilePhoto }
export interface SetMyShortDescriptionParams { language_code?: string, short_description?: string }
export interface SetPassportDataErrorsParams { errors: PassportElementError[], user_id: number }
export interface SetStickerEmojiListParams { emoji_list: string[], sticker: string }
export interface SetStickerKeywordsParams { keywords?: string[], sticker: string }
export interface SetStickerMaskPositionParams { mask_position?: MaskPosition, sticker: string }
export interface SetStickerPositionInSetParams { position: number, sticker: string }
export interface SetStickerSetThumbnailParams { format: 'animated' | 'static' | 'video', name: string, thumbnail?: InputFile | string, user_id: number }
export interface SetStickerSetTitleParams { name: string, title: string }
export interface SetUserEmojiStatusParams { emoji_status_custom_emoji_id?: string, emoji_status_expiration_date?: number, user_id: number }
export interface SetWebhookParams { allowed_updates?: string[], certificate?: InputFile, drop_pending_updates?: boolean, ip_address?: string, max_connections?: number, secret_token?: string, url: string }
export interface StopMessageLiveLocationParams { business_connection_id?: string, chat_id?: number | string, inline_message_id?: string, message_id?: number, reply_markup?: InlineKeyboardMarkup }
export interface StopPollParams { business_connection_id?: string, chat_id: number | string, message_id: number, reply_markup?: InlineKeyboardMarkup }
export interface TransferBusinessAccountStarsParams { business_connection_id: string, star_count: number }
export interface TransferGiftParams { business_connection_id: string, new_owner_chat_id: number, owned_gift_id: string, star_count?: number }
export interface UnbanChatMemberParams { chat_id: number | string, only_if_banned?: boolean, user_id: number }
export interface UnbanChatSenderChatParams { chat_id: number | string, sender_chat_id: number }
export interface UnhideGeneralForumTopicParams { chat_id: number | string }
export interface UnpinAllChatMessagesParams { chat_id: number | string }
export interface UnpinAllForumTopicMessagesParams { chat_id: number | string, message_thread_id: number }
export interface UnpinAllGeneralForumTopicMessagesParams { chat_id: number | string }
export interface UnpinChatMessageParams { business_connection_id?: string, chat_id: number | string, message_id?: number }
export interface UpgradeGiftParams { business_connection_id: string, keep_original_details?: boolean, owned_gift_id: string, star_count?: number }
export interface UploadStickerFileParams { sticker: InputFile, sticker_format: 'animated' | 'static' | 'video', user_id: number }
export interface VerifyChatParams { custom_description?: string, chat_id: number | string }
export interface VerifyUserParams { custom_description?: string, user_id: number }

export type ApiTransport = (url: string, init: RequestInit) => Promise<Response>;

export interface ApiErrorParameters {
  migrate_to_chat_id?: number;
  retry_after?: number;
}

export interface ApiErrorOptions extends ErrorOptions {
  parameters?: ApiErrorParameters;
}

export class ApiError extends Error {
  readonly code: number;
  readonly parameters?: Readonly<ApiErrorParameters>;
  constructor(message: string, code: number, options?: ApiErrorOptions);
}

export class Api {
  static readonly version: string;
  static call<T>(api: Api, method: string, params?: Record<string, any>): Promise<T>;
  constructor(botToken: string);
  addStickerToSet(params: AddStickerToSetParams): Promise<true>;
  answerCallbackQuery(params: AnswerCallbackQueryParams): Promise<true>;
  answerChatJoinRequestQuery(params: AnswerChatJoinRequestQueryParams): Promise<true>;
  answerGuestQuery(params: AnswerGuestQueryParams): Promise<SentGuestMessage>;
  answerInlineQuery(params: AnswerInlineQueryParams): Promise<true>;
  answerPreCheckoutQuery(params: AnswerPreCheckoutQueryParams): Promise<true>;
  answerShippingQuery(params: AnswerShippingQueryParams): Promise<true>;
  answerWebAppQuery(params: AnswerWebAppQueryParams): Promise<SentWebAppMessage>;
  approveChatJoinRequest(params: ApproveChatJoinRequestParams): Promise<true>;
  approveSuggestedPost(params: ApproveSuggestedPostParams): Promise<true>;
  banChatMember(params: BanChatMemberParams): Promise<true>;
  banChatSenderChat(params: BanChatSenderChatParams): Promise<true>;
  close(): Promise<true>;
  closeForumTopic(params: CloseForumTopicParams): Promise<true>;
  closeGeneralForumTopic(params: CloseGeneralForumTopicParams): Promise<true>;
  convertGiftToStars(params: ConvertGiftToStarsParams): Promise<true>;
  copyMessage(params: CopyMessageParams): Promise<MessageId>;
  copyMessages(params: CopyMessagesParams): Promise<MessageId[]>;
  createChatInviteLink(params: CreateChatInviteLinkParams): Promise<ChatInviteLink>;
  createChatSubscriptionInviteLink(params: CreateChatSubscriptionInviteLinkParams): Promise<ChatInviteLink>;
  createForumTopic(params: CreateForumTopicParams): Promise<ForumTopic>;
  createInvoiceLink(params: CreateInvoiceLinkParams): Promise<string>;
  createNewStickerSet(params: CreateNewStickerSetParams): Promise<true>;
  declineChatJoinRequest(params: DeclineChatJoinRequestParams): Promise<true>;
  declineSuggestedPost(params: DeclineSuggestedPostParams): Promise<true>;
  deleteAllMessageReactions(params: DeleteAllMessageReactionsParams): Promise<true>;
  deleteBusinessMessages(params: DeleteBusinessMessagesParams): Promise<true>;
  deleteChatPhoto(params: DeleteChatPhotoParams): Promise<true>;
  deleteChatStickerSet(params: DeleteChatStickerSetParams): Promise<true>;
  deleteEphemeralMessage(params: DeleteEphemeralMessageParams): Promise<true>;
  deleteForumTopic(params: DeleteForumTopicParams): Promise<true>;
  deleteMessage(params: DeleteMessageParams): Promise<true>;
  deleteMessageReaction(params: DeleteMessageReactionParams): Promise<true>;
  deleteMessages(params: DeleteMessagesParams): Promise<true>;
  deleteMyCommands(params?: DeleteMyCommandsParams): Promise<true>;
  deleteStickerFromSet(params: DeleteStickerFromSetParams): Promise<true>;
  deleteStickerSet(params: DeleteStickerSetParams): Promise<true>;
  deleteStory(params: DeleteStoryParams): Promise<true>;
  deleteWebhook(params?: DeleteWebhookParams): Promise<true>;
  editChatInviteLink(params: EditChatInviteLinkParams): Promise<ChatInviteLink>;
  editChatSubscriptionInviteLink(params: EditChatSubscriptionInviteLinkParams): Promise<ChatInviteLink>;
  editEphemeralMessageCaption(params: EditEphemeralMessageCaptionParams): Promise<true>;
  editEphemeralMessageMedia(params: EditEphemeralMessageMediaParams): Promise<true>;
  editEphemeralMessageReplyMarkup(params: EditEphemeralMessageReplyMarkupParams): Promise<true>;
  editEphemeralMessageText(params: EditEphemeralMessageTextParams): Promise<true>;
  editForumTopic(params: EditForumTopicParams): Promise<true>;
  editGeneralForumTopic(params: EditGeneralForumTopicParams): Promise<true>;
  editMessageCaption(params?: EditMessageCaptionParams): Promise<Message | true>;
  editMessageChecklist(params: EditMessageChecklistParams): Promise<Message>;
  editMessageLiveLocation(params: EditMessageLiveLocationParams): Promise<Message | true>;
  editMessageMedia(params: EditMessageMediaParams): Promise<Message | true>;
  editMessageReplyMarkup(params?: EditMessageReplyMarkupParams): Promise<Message | true>;
  editMessageText(params: EditMessageTextParams): Promise<Message | true>;
  editStory(params: EditStoryParams): Promise<Story>;
  editUserStarSubscription(params: EditUserStarSubscriptionParams): Promise<true>;
  exportChatInviteLink(params: ExportChatInviteLinkParams): Promise<string>;
  forwardMessage(params: ForwardMessageParams): Promise<Message>;
  forwardMessages(params: ForwardMessagesParams): Promise<MessageId[]>;
  getAvailableGifts(): Promise<Gifts>;
  getBusinessAccountGifts(params: GetBusinessAccountGiftsParams): Promise<OwnedGifts>;
  getBusinessAccountStarBalance(params: GetBusinessAccountStarBalanceParams): Promise<StarAmount>;
  getBusinessConnection(params: GetBusinessConnectionParams): Promise<BusinessConnection>;
  getChat(params: GetChatParams): Promise<ChatFullInfo>;
  getChatAdministrators(params: GetChatAdministratorsParams): Promise<ChatMember[]>;
  getChatGifts(params: GetChatGiftsParams): Promise<OwnedGifts>;
  getChatMember(params: GetChatMemberParams): Promise<ChatMember>;
  getChatMemberCount(params: GetChatMemberCountParams): Promise<number>;
  getChatMenuButton(params?: GetChatMenuButtonParams): Promise<MenuButton>;
  getCustomEmojiStickers(params: GetCustomEmojiStickersParams): Promise<Sticker[]>;
  getFile(params: GetFileParams): Promise<File>;
  getForumTopicIconStickers(): Promise<Sticker[]>;
  getGameHighScores(params: GetGameHighScoresParams): Promise<GameHighScore>;
  getManagedBotAccessSettings(params: GetManagedBotAccessSettingsParams): Promise<BotAccessSettings>;
  getManagedBotToken(params: GetManagedBotTokenParams): Promise<string>;
  getMe(): Promise<User>;
  getMyCommands(params?: GetMyCommandsParams): Promise<BotCommand>;
  getMyDefaultAdministratorRights(params?: GetMyDefaultAdministratorRightsParams): Promise<ChatAdministratorRights>;
  getMyDescription(params?: GetMyDescriptionParams): Promise<BotDescription>;
  getMyName(params?: GetMyNameParams): Promise<BotName>;
  getMyShortDescription(params?: GetMyShortDescriptionParams): Promise<BotShortDescription>;
  getMyStarBalance(): Promise<StarAmount>;
  getStarTransactions(params?: GetStarTransactionsParams): Promise<StarTransactions>;
  getStickerSet(params: GetStickerSetParams): Promise<StickerSet>;
  getUpdates(params?: GetUpdatesParams): Promise<Update[]>;
  getUserChatBoosts(params: GetUserChatBoostsParams): Promise<UserChatBoosts>;
  getUserGifts(params: GetUserGiftsParams): Promise<OwnedGifts>;
  getUserPersonalChatMessages(params: GetUserPersonalChatMessagesParams): Promise<Message[]>;
  getUserProfileAudios(params: GetUserProfileAudiosParams): Promise<UserProfileAudios>;
  getUserProfilePhotos(params: GetUserProfilePhotosParams): Promise<UserProfilePhotos>;
  getWebhookInfo(): Promise<WebhookInfo>;
  giftPremiumSubscription(params: GiftPremiumSubscriptionParams): Promise<true>;
  hideGeneralForumTopic(params: HideGeneralForumTopicParams): Promise<true>;
  leaveChat(params: LeaveChatParams): Promise<true>;
  logOut(): Promise<true>;
  pinChatMessage(params: PinChatMessageParams): Promise<true>;
  postStory(params: PostStoryParams): Promise<Story>;
  promoteChatMember(params: PromoteChatMemberParams): Promise<true>;
  readBusinessMessage(params: ReadBusinessMessageParams): Promise<true>;
  refundStarPayment(params: RefundStarPaymentParams): Promise<true>;
  removeBusinessAccountProfilePhoto(params: RemoveBusinessAccountProfilePhotoParams): Promise<true>;
  removeChatVerification(params: RemoveChatVerificationParams): Promise<true>;
  removeMyProfilePhoto(): Promise<true>;
  removeUserVerification(params: RemoveUserVerificationParams): Promise<true>;
  reopenForumTopic(params: ReopenForumTopicParams): Promise<true>;
  reopenGeneralForumTopic(params: ReopenGeneralForumTopicParams): Promise<true>;
  replaceManagedBotToken(params: ReplaceManagedBotTokenParams): Promise<string>;
  replaceStickerInSet(params: ReplaceStickerInSetParams): Promise<true>;
  repostStory(params: RepostStoryParams): Promise<Story>;
  restrictChatMember(params: RestrictChatMemberParams): Promise<true>;
  revokeChatInviteLink(params: RevokeChatInviteLinkParams): Promise<ChatInviteLink>;
  savePreparedInlineMessage(params: SavePreparedInlineMessageParams): Promise<PreparedInlineMessage>;
  savePreparedKeyboardButton(params: SavePreparedKeyboardButtonParams): Promise<PreparedKeyboardButton>;
  sendAnimation(params: SendAnimationParams): Promise<Message>;
  sendAudio(params: SendAudioParams): Promise<Message>;
  sendChatAction(params: SendChatActionParams): Promise<true>;
  sendChatJoinRequestWebApp(params: SendChatJoinRequestWebAppParams): Promise<true>;
  sendChecklist(params: SendChecklistParams): Promise<Message>;
  sendContact(params: SendContactParams): Promise<Message>;
  sendDice(params: SendDiceParams): Promise<Message>;
  sendDocument(params: SendDocumentParams): Promise<Message>;
  sendGame(params: SendGameParams): Promise<Message>;
  sendGift(params: SendGiftParams): Promise<true>;
  sendInvoice(params: SendInvoiceParams): Promise<Message>;
  sendLivePhoto(params: SendLivePhotoParams): Promise<Message>;
  sendLocation(params: SendLocationParams): Promise<Message>;
  sendMediaGroup(params: SendMediaGroupParams): Promise<Message>;
  sendMessage(params: SendMessageParams): Promise<Message>;
  sendMessageDraft(params: SendMessageDraftParams): Promise<true>;
  sendPaidMedia(params: SendPaidMediaParams): Promise<Message>;
  sendPhoto(params: SendPhotoParams): Promise<Message>;
  sendPoll(params: SendPollParams): Promise<Message>;
  sendRichMessage(params: SendRichMessageParams): Promise<Message>;
  sendRichMessageDraft(params: SendRichMessageDraftParams): Promise<true>;
  sendSticker(params: SendStickerParams): Promise<Message>;
  sendVenue(params: SendVenueParams): Promise<Message>;
  sendVideo(params: SendVideoParams): Promise<Message>;
  sendVideoNote(params: SendVideoNoteParams): Promise<Message>;
  sendVoice(params: SendVoiceParams): Promise<Message>;
  setBusinessAccountBio(params: SetBusinessAccountBioParams): Promise<true>;
  setBusinessAccountGiftSettings(params: SetBusinessAccountGiftSettingsParams): Promise<true>;
  setBusinessAccountName(params: SetBusinessAccountNameParams): Promise<true>;
  setBusinessAccountProfilePhoto(params: SetBusinessAccountProfilePhotoParams): Promise<true>;
  setBusinessAccountUsername(params: SetBusinessAccountUsernameParams): Promise<true>;
  setChatAdministratorCustomTitle(params: SetChatAdministratorCustomTitleParams): Promise<true>;
  setChatDescription(params: SetChatDescriptionParams): Promise<true>;
  setChatMemberTag(params: SetChatMemberTagParams): Promise<true>;
  setChatMenuButton(params?: SetChatMenuButtonParams): Promise<true>;
  setChatPermissions(params: SetChatPermissionsParams): Promise<true>;
  setChatPhoto(params: SetChatPhotoParams): Promise<true>;
  setChatStickerSet(params: SetChatStickerSetParams): Promise<true>;
  setChatTitle(params: SetChatTitleParams): Promise<true>;
  setCustomEmojiStickerSetThumbnail(params: SetCustomEmojiStickerSetThumbnailParams): Promise<true>;
  setGameScore(params: SetGameScoreParams): Promise<Message | true>;
  setManagedBotAccessSettings(params: SetManagedBotAccessSettingsParams): Promise<true>;
  setMessageReaction(params: SetMessageReactionParams): Promise<true>;
  setMyCommands(params: SetMyCommandsParams): Promise<true>;
  setMyDefaultAdministratorRights(params?: SetMyDefaultAdministratorRightsParams): Promise<true>;
  setMyDescription(params?: SetMyDescriptionParams): Promise<true>;
  setMyName(params?: SetMyNameParams): Promise<true>;
  setMyProfilePhoto(params: SetMyProfilePhotoParams): Promise<true>;
  setMyShortDescription(params?: SetMyShortDescriptionParams): Promise<true>;
  setPassportDataErrors(params: SetPassportDataErrorsParams): Promise<true>;
  setStickerEmojiList(params: SetStickerEmojiListParams): Promise<true>;
  setStickerKeywords(params: SetStickerKeywordsParams): Promise<true>;
  setStickerMaskPosition(params: SetStickerMaskPositionParams): Promise<true>;
  setStickerPositionInSet(params: SetStickerPositionInSetParams): Promise<true>;
  setStickerSetThumbnail(params: SetStickerSetThumbnailParams): Promise<true>;
  setStickerSetTitle(params: SetStickerSetTitleParams): Promise<true>;
  setUserEmojiStatus(params: SetUserEmojiStatusParams): Promise<true>;
  setWebhook(params: SetWebhookParams): Promise<true>;
  stopMessageLiveLocation(params?: StopMessageLiveLocationParams): Promise<Message | true>;
  stopPoll(params: StopPollParams): Promise<Poll>;
  transferBusinessAccountStars(params: TransferBusinessAccountStarsParams): Promise<true>;
  transferGift(params: TransferGiftParams): Promise<true>;
  unbanChatMember(params: UnbanChatMemberParams): Promise<true>;
  unbanChatSenderChat(params: UnbanChatSenderChatParams): Promise<true>;
  unhideGeneralForumTopic(params: UnhideGeneralForumTopicParams): Promise<true>;
  unpinAllChatMessages(params: UnpinAllChatMessagesParams): Promise<true>;
  unpinAllForumTopicMessages(params: UnpinAllForumTopicMessagesParams): Promise<true>;
  unpinAllGeneralForumTopicMessages(params: UnpinAllGeneralForumTopicMessagesParams): Promise<true>;
  unpinChatMessage(params: UnpinChatMessageParams): Promise<true>;
  upgradeGift(params: UpgradeGiftParams): Promise<true>;
  uploadStickerFile(params: UploadStickerFileParams): Promise<File>;
  verifyChat(params: VerifyChatParams): Promise<true>;
  verifyUser(params: VerifyUserParams): Promise<true>;
  keepAlive: boolean;
  timeout: number;
  transport: ApiTransport | null;
}
