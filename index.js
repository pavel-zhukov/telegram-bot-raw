import { File as InputFile } from 'node:buffer';
export { InputFile };

function createFormData(params) {
  const result = new FormData();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined)
      continue;
    if (typeof value === 'string')
      result.append(key, value)
    else if (value instanceof InputFile)
      result.append(key, value, value.name);
    else
      result.append(key, JSON.stringify(value));
  }
  return result;
}

function createRequestInit(params) {
  /** @type {RequestInit} */
  const result = {};
  if (params !== undefined) {
    const values = Object.values(params);
    if (values.some(value => value instanceof InputFile)) {
      result.body = createFormData(params);
      result.method = 'POST';
    }
    else if (values.length > 0) {
      result.body = JSON.stringify(params);
      result.headers = { 'Content-Type': 'application/json' };
      result.method = 'POST';
    }
  }
  return result;
}

export class ApiError extends Error {

  #code;
  #parameters;

  constructor(message, code, options) {
    super(message, options);
    this.name = 'ApiError';
    this.#code = code;
    if (options?.parameters !== undefined)
      this.#parameters = Object.freeze({ ...options.parameters });
  }

  get code() {
    return this.#code;
  }

  get parameters() {
    return this.#parameters;
  }

}

export class Api {

  static call(api, method, params) {
    return api.#call(method, params);
  }

  static get version() {
    return '10.2';
  }

  #keepAlive = false;
  #path;
  #timeout = 0;

  /** @type {import('.').ApiTransport?} */
  #transport = null;

  async #call(method, params) {
    const init = createRequestInit(params);
    if (this.#keepAlive)
      init.keepalive = true;
    const timeout = this.#timeout;
    if (timeout > 0)
      init.signal = AbortSignal.timeout(timeout);
    const transport = this.#transport ?? fetch;
    const response = await transport(this.#path + method, init);
    const json = await response.json();
    if (json.ok)
      return json.result;
    throw new ApiError(json.description, json.error_code, {
      cause: Object.freeze(json),
      parameters: json.parameters
    });
  }

  constructor(botToken) {
    this.#path = `https://api.telegram.org/bot${botToken}/`;
  }

  addStickerToSet(params) { return this.#call('addStickerToSet', params); }
  answerCallbackQuery(params) { return this.#call('answerCallbackQuery', params); }
  answerChatJoinRequestQuery(params) { return this.#call('answerChatJoinRequestQuery', params); }
  answerGuestQuery(params) { return this.#call('answerGuestQuery', params); }
  answerInlineQuery(params) { return this.#call('answerInlineQuery', params); }
  answerPreCheckoutQuery(params) { return this.#call('answerPreCheckoutQuery', params); }
  answerShippingQuery(params) { return this.#call('answerShippingQuery', params); }
  answerWebAppQuery(params) { return this.#call('answerWebAppQuery', params); }
  approveChatJoinRequest(params) { return this.#call('approveChatJoinRequest', params); }
  approveSuggestedPost(params) { return this.#call('approveSuggestedPost', params); }
  banChatMember(params) { return this.#call('banChatMember', params); }
  banChatSenderChat(params) { return this.#call('banChatSenderChat', params); }
  close() { return this.#call('close'); }
  closeForumTopic(params) { return this.#call('closeForumTopic', params); }
  closeGeneralForumTopic(params) { return this.#call('closeGeneralForumTopic', params); }
  convertGiftToStars(params) { return this.#call('convertGiftToStars', params); }
  copyMessage(params) { return this.#call('copyMessage', params); }
  copyMessages(params) { return this.#call('copyMessages', params); }
  createChatInviteLink(params) { return this.#call('createChatInviteLink', params); }
  createChatSubscriptionInviteLink(params) { return this.#call('createChatSubscriptionInviteLink', params); }
  createForumTopic(params) { return this.#call('createForumTopic', params); }
  createInvoiceLink(params) { return this.#call('createInvoiceLink', params); }
  createNewStickerSet(params) { return this.#call('createNewStickerSet', params); }
  declineChatJoinRequest(params) { return this.#call('declineChatJoinRequest', params); }
  declineSuggestedPost(params) { return this.#call('declineSuggestedPost', params); }
  deleteAllMessageReactions(params) { return this.#call('deleteAllMessageReactions', params); }
  deleteBusinessMessages(params) { return this.#call('deleteBusinessMessages', params); }
  deleteChatPhoto(params) { return this.#call('deleteChatPhoto', params); }
  deleteChatStickerSet(params) { return this.#call('deleteChatStickerSet', params); }
  deleteEphemeralMessage(params) { return this.#call('deleteEphemeralMessage', params); }
  deleteForumTopic(params) { return this.#call('deleteForumTopic', params); }
  deleteMessage(params) { return this.#call('deleteMessage', params); }
  deleteMessageReaction(params) { return this.#call('deleteMessageReaction', params); }
  deleteMessages(params) { return this.#call('deleteMessages', params); }
  deleteMyCommands(params) { return this.#call('deleteMyCommands', params); }
  deleteStickerFromSet(params) { return this.#call('deleteStickerFromSet', params); }
  deleteStickerSet(params) { return this.#call('deleteStickerSet', params); }
  deleteStory(params) { return this.#call('deleteStory', params); }
  deleteWebhook(params) { return this.#call('deleteWebhook', params); }
  editChatInviteLink(params) { return this.#call('editChatInviteLink', params); }
  editChatSubscriptionInviteLink(params) { return this.#call('editChatSubscriptionInviteLink', params); }
  editEphemeralMessageCaption(params) { return this.#call('editEphemeralMessageCaption', params); }
  editEphemeralMessageMedia(params) { return this.#call('editEphemeralMessageMedia', params); }
  editEphemeralMessageReplyMarkup(params) { return this.#call('editEphemeralMessageReplyMarkup', params); }
  editEphemeralMessageText(params) { return this.#call('editEphemeralMessageText', params); }
  editForumTopic(params) { return this.#call('editForumTopic', params); }
  editGeneralForumTopic(params) { return this.#call('editGeneralForumTopic', params); }
  editMessageCaption(params) { return this.#call('editMessageCaption', params); }
  editMessageChecklist(params) { return this.#call('editMessageChecklist', params); }
  editMessageLiveLocation(params) { return this.#call('editMessageLiveLocation', params); }
  editMessageMedia(params) { return this.#call('editMessageMedia', params); }
  editMessageReplyMarkup(params) { return this.#call('editMessageReplyMarkup', params); }
  editMessageText(params) { return this.#call('editMessageText', params); }
  editStory(params) { return this.#call('editStory', params); }
  editUserStarSubscription(params) { return this.#call('editUserStarSubscription', params); }
  exportChatInviteLink(params) { return this.#call('exportChatInviteLink', params); }
  forwardMessage(params) { return this.#call('forwardMessage', params); }
  forwardMessages(params) { return this.#call('forwardMessages', params); }
  getAvailableGifts() { return this.#call('getAvailableGifts'); }
  getBusinessAccountGifts(params) { return this.#call('getBusinessAccountGifts', params); }
  getBusinessAccountStarBalance(params) { return this.#call('getBusinessAccountStarBalance', params); }
  getBusinessConnection(params) { return this.#call('getBusinessConnection', params); }
  getChat(params) { return this.#call('getChat', params); }
  getChatAdministrators(params) { return this.#call('getChatAdministrators', params); }
  getChatGifts(params) { return this.#call('getChatGifts', params); }
  getChatMember(params) { return this.#call('getChatMember', params); }
  getChatMemberCount(params) { return this.#call('getChatMemberCount', params); }
  getChatMenuButton(params) { return this.#call('getChatMenuButton', params); }
  getCustomEmojiStickers(params) { return this.#call('getCustomEmojiStickers', params); }
  getFile(params) { return this.#call('getFile', params); }
  getForumTopicIconStickers() { return this.#call('getForumTopicIconStickers'); }
  getGameHighScores(params) { return this.#call('getGameHighScores', params); }
  getManagedBotAccessSettings(params) { return this.#call('getManagedBotAccessSettings', params); }
  getManagedBotToken(params) { return this.#call('getManagedBotToken', params); }
  getMe() { return this.#call('getMe'); }
  getMyCommands(params) { return this.#call('getMyCommands', params); }
  getMyDefaultAdministratorRights(params) { return this.#call('getMyDefaultAdministratorRights', params); }
  getMyDescription(params) { return this.#call('getMyDescription', params); }
  getMyName(params) { return this.#call('getMyName', params); }
  getMyShortDescription(params) { return this.#call('getMyShortDescription', params); }
  getMyStarBalance() { return this.#call('getMyStarBalance'); }
  getStarTransactions(params) { return this.#call('getStarTransactions', params); }
  getStickerSet(params) { return this.#call('getStickerSet', params); }
  getUpdates(params) { return this.#call('getUpdates', params); }
  getUserChatBoosts(params) { return this.#call('getUserChatBoosts', params); }
  getUserGifts(params) { return this.#call('getUserGifts', params); }
  getUserPersonalChatMessages(params) { return this.#call('getUserPersonalChatMessages', params); }
  getUserProfileAudios(params) { return this.#call('getUserProfileAudios', params); }
  getUserProfilePhotos(params) { return this.#call('getUserProfilePhotos', params); }
  getWebhookInfo() { return this.#call('getWebhookInfo'); }
  giftPremiumSubscription(params) { return this.#call('giftPremiumSubscription', params); }
  hideGeneralForumTopic(params) { return this.#call('hideGeneralForumTopic', params); }
  leaveChat(params) { return this.#call('leaveChat', params); }
  logOut() { return this.#call('logOut'); }
  pinChatMessage(params) { return this.#call('pinChatMessage', params); }
  postStory(params) { return this.#call('postStory', params); }
  promoteChatMember(params) { return this.#call('promoteChatMember', params); }
  readBusinessMessage(params) { return this.#call('readBusinessMessage', params); }
  refundStarPayment(params) { return this.#call('refundStarPayment', params); }
  removeBusinessAccountProfilePhoto(params) { return this.#call('removeBusinessAccountProfilePhoto', params); }
  removeChatVerification(params) { return this.#call('removeChatVerification', params); }
  removeMyProfilePhoto() { return this.#call('removeMyProfilePhoto'); }
  removeUserVerification(params) { return this.#call('removeUserVerification', params); }
  reopenForumTopic(params) { return this.#call('reopenForumTopic', params); }
  reopenGeneralForumTopic(params) { return this.#call('reopenGeneralForumTopic', params); }
  replaceManagedBotToken(params) { return this.#call('replaceManagedBotToken', params); }
  replaceStickerInSet(params) { return this.#call('replaceStickerInSet', params); }
  repostStory(params) { return this.#call('repostStory', params); }
  restrictChatMember(params) { return this.#call('restrictChatMember', params); }
  revokeChatInviteLink(params) { return this.#call('revokeChatInviteLink', params); }
  savePreparedInlineMessage(params) { return this.#call('savePreparedInlineMessage', params); }
  savePreparedKeyboardButton(params) { return this.#call('savePreparedKeyboardButton', params); }
  sendAnimation(params) { return this.#call('sendAnimation', params); }
  sendAudio(params) { return this.#call('sendAudio', params); }
  sendChatAction(params) { return this.#call('sendChatAction', params); }
  sendChatJoinRequestWebApp(params) { return this.#call('sendChatJoinRequestWebApp', params); }
  sendChecklist(params) { return this.#call('sendChecklist', params); }
  sendContact(params) { return this.#call('sendContact', params); }
  sendDice(params) { return this.#call('sendDice', params); }
  sendDocument(params) { return this.#call('sendDocument', params); }
  sendGame(params) { return this.#call('sendGame', params); }
  sendGift(params) { return this.#call('sendGift', params); }
  sendInvoice(params) { return this.#call('sendInvoice', params); }
  sendLivePhoto(params) { return this.#call('sendLivePhoto', params); }
  sendLocation(params) { return this.#call('sendLocation', params); }
  sendMediaGroup(params) { return this.#call('sendMediaGroup', params); }
  sendMessage(params) { return this.#call('sendMessage', params); }
  sendMessageDraft(params) { return this.#call('sendMessageDraft', params); }
  sendPaidMedia(params) { return this.#call('sendPaidMedia', params); }
  sendPhoto(params) { return this.#call('sendPhoto', params); }
  sendPoll(params) { return this.#call('sendPoll', params); }
  sendRichMessage(params) { return this.#call('sendRichMessage', params); }
  sendRichMessageDraft(params) { return this.#call('sendRichMessageDraft', params); }
  sendSticker(params) { return this.#call('sendSticker', params); }
  sendVenue(params) { return this.#call('sendVenue', params); }
  sendVideo(params) { return this.#call('sendVideo', params); }
  sendVideoNote(params) { return this.#call('sendVideoNote', params); }
  sendVoice(params) { return this.#call('sendVoice', params); }
  setBusinessAccountBio(params) { return this.#call('setBusinessAccountBio', params); }
  setBusinessAccountGiftSettings(params) { return this.#call('setBusinessAccountGiftSettings', params); }
  setBusinessAccountName(params) { return this.#call('setBusinessAccountName', params); }
  setBusinessAccountProfilePhoto(params) { return this.#call('setBusinessAccountProfilePhoto', params); }
  setBusinessAccountUsername(params) { return this.#call('setBusinessAccountUsername', params); }
  setChatAdministratorCustomTitle(params) { return this.#call('setChatAdministratorCustomTitle', params); }
  setChatDescription(params) { return this.#call('setChatDescription', params); }
  setChatMemberTag(params) { return this.#call('setChatMemberTag', params); }
  setChatMenuButton(params) { return this.#call('setChatMenuButton', params); }
  setChatPermissions(params) { return this.#call('setChatPermissions', params); }
  setChatPhoto(params) { return this.#call('setChatPhoto', params); }
  setChatStickerSet(params) { return this.#call('setChatStickerSet', params); }
  setChatTitle(params) { return this.#call('setChatTitle', params); }
  setCustomEmojiStickerSetThumbnail(params) { return this.#call('setCustomEmojiStickerSetThumbnail', params); }
  setGameScore(params) { return this.#call('setGameScore', params); }
  setManagedBotAccessSettings(params) { return this.#call('setManagedBotAccessSettings', params); }
  setMessageReaction(params) { return this.#call('setMessageReaction', params); }
  setMyCommands(params) { return this.#call('setMyCommands', params); }
  setMyDefaultAdministratorRights(params) { return this.#call('setMyDefaultAdministratorRights', params); }
  setMyDescription(params) { return this.#call('setMyDescription', params); }
  setMyName(params) { return this.#call('setMyName', params); }
  setMyProfilePhoto(params) { return this.#call('setMyProfilePhoto', params); }
  setMyShortDescription(params) { return this.#call('setMyShortDescription', params); }
  setPassportDataErrors(params) { return this.#call('setPassportDataErrors', params); }
  setStickerEmojiList(params) { return this.#call('setStickerEmojiList', params); }
  setStickerKeywords(params) { return this.#call('setStickerKeywords', params); }
  setStickerMaskPosition(params) { return this.#call('setStickerMaskPosition', params); }
  setStickerPositionInSet(params) { return this.#call('setStickerPositionInSet', params); }
  setStickerSetThumbnail(params) { return this.#call('setStickerSetThumbnail', params); }
  setStickerSetTitle(params) { return this.#call('setStickerSetTitle', params); }
  setUserEmojiStatus(params) { return this.#call('setUserEmojiStatus', params); }
  setWebhook(params) { return this.#call('setWebhook', params); }
  stopMessageLiveLocation(params) { return this.#call('stopMessageLiveLocation', params); }
  stopPoll(params) { return this.#call('stopPoll', params); }
  transferBusinessAccountStars(params) { return this.#call('transferBusinessAccountStars', params); }
  transferGift(params) { return this.#call('transferGift', params); }
  unbanChatMember(params) { return this.#call('unbanChatMember', params); }
  unbanChatSenderChat(params) { return this.#call('unbanChatSenderChat', params); }
  unhideGeneralForumTopic(params) { return this.#call('unhideGeneralForumTopic', params); }
  unpinAllChatMessages(params) { return this.#call('unpinAllChatMessages', params); }
  unpinAllForumTopicMessages(params) { return this.#call('unpinAllForumTopicMessages', params); }
  unpinAllGeneralForumTopicMessages(params) { return this.#call('unpinAllGeneralForumTopicMessages', params); }
  unpinChatMessage(params) { return this.#call('unpinChatMessage', params); }
  upgradeGift(params) { return this.#call('upgradeGift', params); }
  uploadStickerFile(params) { return this.#call('uploadStickerFile', params); }
  verifyChat(params) { return this.#call('verifyChat', params); }
  verifyUser(params) { return this.#call('verifyUser', params); }

  get keepAlive() {
    return this.#keepAlive;
  }

  set keepAlive(value) {
    this.#keepAlive = Boolean(value);
  }

  get timeout() {
    return this.#timeout;
  }

  set timeout(value) {
    value = Math.trunc(value);
    this.#timeout = Number.isFinite(value) && value > 0 ? value : 0;
  }

  get transport() {
    return this.#transport;
  }

  set transport(value) {
    this.#transport = value instanceof Function ? value : null;
  }

}
